from django.shortcuts import get_object_or_404, render, redirect
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.contrib.auth import login as auth_login, authenticate, logout
from django.contrib import messages
from .models import Department, Doctor, Appointment

# Create your tests here.

def home(request):
    return render(request, "hospital/index.html")

@login_required(login_url="login")
def appointment(request):

    departments = Department.objects.all()
    doctors = Doctor.objects.all()

    if request.method == "POST":

        patient_name = request.POST.get("patient_name")
        email = request.POST.get("email")
        phone = request.POST.get("phone")
        doctor = request.POST.get("doctor")
        appointment_date = request.POST.get("appointment_date")
        appointment_time = request.POST.get("appointment_time")
        visit_type = request.POST.get("visit_type")
        reason = request.POST.get("reason")

        selected_doctor = Doctor.objects.get(id=doctor)

        existing_appointment = Appointment.objects.filter(
            doctor=selected_doctor,
            appointment_date=appointment_date,
            appointment_time=appointment_time
        ).exists()

        if existing_appointment:
            messages.error(
                request,
                "Sorry, this doctor is already booked for the selected date and time."
            )
            return redirect("appointment")

        Appointment.objects.create(
            user=request.user,
            doctor=selected_doctor,
            patient_name=patient_name,
            email=email,
            phone=phone,
            visit_type=visit_type,
            appointment_date=appointment_date,
            appointment_time=appointment_time,
            reason=reason
        )

        messages.success(
            request,
            "Your appointment has been booked successfully! Our team will review your request and contact you shortly to confirm your appointment."
        )

        return redirect("home")

    context = {
        "departments": departments,
        "doctors": doctors,
    }

    return render(request, "hospital/appointment.html", context)

@login_required
def cancel_appointment(request, appointment_id):
    appointment = get_object_or_404(
        Appointment,
        id=appointment_id,
        user=request.user
    )

    if request.method == "POST":
        appointment.status = "cancelled"
        appointment.save()

        messages.success(request, "Your appointment has been cancelled.")

    return redirect("my_appointments")

def signup(request):

    if request.method == "POST":

        first_name = request.POST.get("first_name")
        last_name = request.POST.get("last_name")
        username = request.POST.get("username")
        email = request.POST.get("email")
        password = request.POST.get("password")
        confirm_password = request.POST.get("confirm_password")

        if password != confirm_password:
            messages.error(request, "Passwords do not match.")
            return redirect("signup")

        if User.objects.filter(username=username).exists():
            messages.error(request, "Username already exists.")
            return redirect("signup")

        if User.objects.filter(email=email).exists():
            messages.error(request, "Email is already registered.")
            return redirect("signup")

        user = User.objects.create_user(
            username=username,
            first_name=first_name,
            last_name=last_name,
            email=email,
            password=password
        )

        auth_login(request, user)

        messages.success(request, "Account created successfully!")

        return redirect("home")

    return render(request, "hospital/signup.html")


def login_view(request):

    if request.method == "POST":

        username = request.POST.get("username")
        password = request.POST.get("password")

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is not None:
            auth_login(request, user)
            messages.success(request, f"Welcome back, {user.first_name}!")
            return redirect("home")

        messages.error(request, "Invalid username or password.")
        return redirect("login")

    return render(request, "hospital/login.html")



@login_required(login_url="login")
def my_appointments(request):

    appointments = Appointment.objects.filter(
        user=request.user
    ).order_by("-appointment_date", "-created_at")

    context = {
        "appointments": appointments
    }

    return render(request, "hospital/my_appointments.html", context)