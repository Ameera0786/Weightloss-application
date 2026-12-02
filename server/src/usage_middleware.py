import time
from services.analytics_service import record_endpoint_usage

async def usage_tracking_middleware(request, call_next):
    start_time = time.time()
    status_code = 500

    try:
        response = await call_next(request)
        status_code = response.status_code
        return response

    finally:
        response_time = (time.time() - start_time) * 1000

        try:
            record_endpoint_usage(
                endpoint=getattr(
                request.scope.get("route"),
                "path",
                request.url.path
            ),
                method=request.method,
                status_code=status_code,
                response_time_ms=response_time
            )
        except Exception as error:
            print("Analytics tracking error:", error)
