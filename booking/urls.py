from django.urls import path
from django.contrib.auth import views as auth_views
from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("appointment/", views.appointment, name="appointment"),
    path("login/", views.login_view, name="login"),
    path("signup/", views.signup, name="signup"),
    path("logout/", auth_views.LogoutView.as_view(next_page="home"), name="logout",),
    path("my-appointments/", views.my_appointments, name="my_appointments"),
    path("cancel-appointment/<int:appointment_id>/",views.cancel_appointment, name="cancel_appointment",)
]
