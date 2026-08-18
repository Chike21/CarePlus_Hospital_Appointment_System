from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class Department(models.Model):
    name = models.CharField(max_length=100)
    
    def __str__(self):
        return self.name


class Doctor(models.Model):
    department = models.ForeignKey(
        Department,
        on_delete=models.CASCADE,
        related_name="doctors")
    
    full_name = models.CharField(max_length=100)

    def __str__(self):
        return self.full_name
    

class Appointment(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="appointments",
        null=True,
        blank=True
    )

    VISIT_TYPES = [
        ("newpatient", "New patient"),
        ("telehealth", "Telehealth"),
        ("checkup", "Routine Checkup"),
        ("followup", "Follow-up"),
        ("emergency", "Emergency"),
    ]

    TIME_SLOTS = [
        ("09:00", "9:00 AM"),
        ("10:30", "10:30 AM"),
        ("12:00", "12:00 PM"),
        ("14:00", "2:00 PM"),
        ("15:30", "3:30 PM"),
        ("17:00", "5:00 PM"),
    ]

    STATUS = [
        ("pending", "Pending"),
        ("approved", "Approved"),
        ("cancelled", "Cancelled"),
        ("completed", "Completed"),
    ]

    doctor = models.ForeignKey(
        Doctor,
        on_delete=models.CASCADE
    )

    patient_name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20)

    visit_type = models.CharField(
        max_length=20,
        choices=VISIT_TYPES
    )

    appointment_date = models.DateField()

    appointment_time = models.CharField(
        max_length=10,
        choices=TIME_SLOTS
    )

    reason = models.TextField(
        blank=True,
        null=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default="pending"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.patient_name} - {self.doctor}"