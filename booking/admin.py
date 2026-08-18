from django.contrib import admin
from .models import Department, Doctor, Appointment

# Register your models here.
admin.site.register(Department)
admin.site.register(Doctor)
@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = (
        "patient_name",
        "doctor",
        "appointment_date",
        "appointment_time",
        "status",
    )

    list_filter = (
        "status",
        "appointment_date",
        "doctor",
    )

    search_fields = (
        "patient_name",
        "email",
    )

    list_editable = (
        "status",
    )