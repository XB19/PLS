from rest_framework.routers import DefaultRouter

from .views import ArticleViewSet, JobOfferViewSet

router = DefaultRouter()
router.register("articles", ArticleViewSet, basename="article")
router.register("jobs", JobOfferViewSet, basename="job")

urlpatterns = router.urls
