// CarePlus Medical — shared interactivity

document.addEventListener('DOMContentLoaded', function () {


// =========================================================
// NAVBAR ACTIVE SECTION
// =========================================================

var navLinks = document.querySelectorAll('.cp-nav-link');
var homeLink = document.querySelector('.cp-home-link');

var sections = [
  document.getElementById('services'),
  document.getElementById('departments'),
  document.getElementById('doctors')
];

function setActiveLink(sectionId) {

  navLinks.forEach(function (link) {
    link.classList.remove('active');
  });

  if (sectionId) {

    var link = document.querySelector(
      '.cp-nav-link[data-section="' + sectionId + '"]'
    );

    if (link) {
      link.classList.add('active');
    }

  } else if (homeLink) {

    homeLink.classList.add('active');

  }
}

function updateNavbarActive() {

  var navbarOffset = 140;
  var currentSection = null;

  sections.forEach(function (section) {

    if (!section) {
      return;
    }

    var rect = section.getBoundingClientRect();

    if (
      rect.top <= navbarOffset &&
      rect.bottom > navbarOffset
    ) {
      currentSection = section;
    }

  });

  if (currentSection) {

    setActiveLink(currentSection.id);

  } else if (window.scrollY < 100) {

    setActiveLink(null);

  }
}

window.addEventListener('scroll', updateNavbarActive);

updateNavbarActive();

// Bootstrap form validation (login, signup, booking)
var forms = document.querySelectorAll('.needs-validation');

Array.prototype.slice.call(forms).forEach(function (form) {
  form.addEventListener('submit', function (event) {

    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    }

    form.classList.add('was-validated');

  }, false);
});

  // Password visibility toggle
  document.querySelectorAll('.cp-toggle-pass').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var input = document.querySelector(btn.getAttribute('data-target'));
      if (!input) return;
      var icon = btn.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('bi-eye');
        icon.classList.add('bi-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.remove('bi-eye-slash');
        icon.classList.add('bi-eye');
      }
    });
  });

  // Set min date = today on any date inputs
  document.querySelectorAll('input[type="date"]').forEach(function (input) {
    var today = new Date().toISOString().split('T')[0];
    input.setAttribute('min', today);
  });

  // Live booking summary on booking.html
  var summaryFields = {
    department: document.getElementById('bookDepartment'),
    doctor: document.getElementById('bookDoctor'),
    date: document.getElementById('bookDate'),
    time: document.getElementById('bookTime'),
    visitType: document.getElementById("bookVisitType")
  };
  var summaryOut = {
    department: document.getElementById('sumDepartment'),
    doctor: document.getElementById('sumDoctor'),
    date: document.getElementById('sumDate'),
    time: document.getElementById('sumTime'),
    visitType: document.getElementById("sumVisitType")
  };
if (summaryFields.department) {
    Object.keys(summaryFields).forEach(function (key) {

        var field = summaryFields[key];
        var out = summaryOut[key];

        if (!field || !out) return;

        var update = function () {

            // Dropdowns
            if (field.tagName === "SELECT") {
                out.textContent = field.options[field.selectedIndex].text;
                return;
            }

            // Date
            if (field.id === "bookDate" && field.value) {
                const date = new Date(field.value);

                out.textContent = date.toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                });

                return;
            }

            // Time
            if (field.id === "bookTime" && field.value) {

                const times = {
                    "09:00": "9:00 AM",
                    "10:30": "10:30 AM",
                    "12:00": "12:00 PM",
                    "14:00": "2:00 PM",
                    "15:30": "3:30 PM",
                    "17:00": "5:00 PM"
                };

                out.textContent = times[field.value] || field.value;
                return;
            }

            // Everything else
            out.textContent = field.value ? field.value : "—";
        };

        field.addEventListener("change", update);
        field.addEventListener("input", update);

        update();

    });
}

  // // Doctor options filtered by department on booking page
  // var deptToDoctors = {
  //   cardiology: ['Dr. Marcus Ellery — Cardiology', 'Dr. Priya Nandan — Cardiology'],
  //   pediatric: ['Dr. Sofia Alden — Pediatrics', 'Dr. James Okafor — Pediatrics'],
  //   emergency: ['Dr. Lena Kowalski — Emergency Care', 'Dr. Tom Reyes — Emergency Care'],
  //   dermatology: ['Dr. Aisha Rahman — Dermatology'],
  //   orthopedics: ['Dr. Victor Hale — Orthopedics'],
  //   neurology: ['Dr. Grace Lindqvist — Neurology']
  // };
  // var deptSelect = document.getElementById('bookDepartment');
  // var doctorSelect = document.getElementById('bookDoctor');
  // if (deptSelect && doctorSelect) {
  //   deptSelect.addEventListener('change', function () {
  //     var list = deptToDoctors[deptSelect.value] || [];
  //     doctorSelect.innerHTML = '<option value="" selected disabled>Choose a doctor</option>';
  //     list.forEach(function (name) {
  //       var opt = document.createElement('option');
  //       opt.value = name;
  //       opt.textContent = name;
  //       doctorSelect.appendChild(opt);
  //     });
  //     doctorSelect.disabled = list.length === 0;
  //   });
  // }

const departmentSelect = document.getElementById("bookDepartment");
const doctorSelect = document.getElementById("bookDoctor");

if (departmentSelect && doctorSelect) {

    departmentSelect.addEventListener("change", function () {

        const selectedDepartment = this.value;

        doctorSelect.disabled = false;

        Array.from(doctorSelect.options).forEach(function(option) {

            if (option.value === "") return;

            if (option.dataset.department === selectedDepartment) {
                option.hidden = false;
            } else {
                option.hidden = true;
            }

        });

        doctorSelect.value = "";
    });

}

  // Time slot selection buttons
  document.querySelectorAll('.cp-time-slot').forEach(function (slot) {
    slot.addEventListener('click', function () {
      document.querySelectorAll('.cp-time-slot').forEach(function (s) { s.classList.remove('active'); });
      slot.classList.add('active');
      var timeInput = document.getElementById('bookTime');
      if (timeInput) {
        timeInput.value = slot.dataset.time;
        timeInput.dispatchEvent(new Event('change'));
      }
    });
  });

  // Navbar shrink/blur on scroll (subtle)
  var nav = document.querySelector('.cp-navbar');
  if (nav) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 12) {
        nav.style.boxShadow = '0 14px 30px -14px rgba(20,64,71,0.35)';
      } else {
        nav.style.boxShadow = '';
      }
    });
  }
});
