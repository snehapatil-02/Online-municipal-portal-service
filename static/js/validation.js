/**
 * Shirpur-Varwade Municipal Council: Client-Side Form Validation
 */

document.addEventListener('DOMContentLoaded', function () {
  // 1. Complaint Submission File & Field Validation
  const complaintForm = document.getElementById('complaintForm');
  if (complaintForm) {
    const fileInput = document.getElementById('imageFile');
    const fileError = document.getElementById('fileError');
    const MAX_SIZE = 5 * 1024 * 1024; // 5 MB
    const ALLOWED_EXTS = ['jpg', 'jpeg', 'png'];

    if (fileInput) {
      fileInput.addEventListener('change', function () {
        if (fileError) fileError.textContent = '';
        const file = fileInput.files[0];
        if (!file) return;

        const ext = file.name.split('.').pop().toLowerCase();
        if (!ALLOWED_EXTS.includes(ext)) {
          if (fileError) fileError.textContent = 'Only JPG, JPEG, and PNG images are allowed.';
          fileInput.value = '';
          return;
        }

        if (file.size > MAX_SIZE) {
          if (fileError) fileError.textContent = 'Selected file exceeds the maximum limit of 5 MB.';
          fileInput.value = '';
          return;
        }
      });
    }

    complaintForm.addEventListener('submit', function (e) {
      const title = document.getElementById('title');
      const desc = document.getElementById('description');
      const loc = document.getElementById('location');

      let isValid = true;
      if (title && title.value.trim().length < 5) {
        alert('Please enter a complaint title with at least 5 characters.');
        title.focus();
        isValid = false;
      } else if (desc && desc.value.trim().length < 15) {
        alert('Please provide a description with at least 15 characters to explain the issue clearly.');
        desc.focus();
        isValid = false;
      } else if (loc && loc.value.trim().length < 5) {
        alert('Please provide an accurate location with street or area details.');
        loc.focus();
        isValid = false;
      }

      if (!isValid) {
        e.preventDefault();
      }
    });
  }

  // 2. Registration Password Match
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', function (e) {
      const p1 = document.getElementById('regPassword');
      const p2 = document.getElementById('regConfirmPassword');
      if (p1 && p2 && p1.value !== p2.value) {
        alert('Passwords do not match. Please re-enter.');
        p2.focus();
        e.preventDefault();
      }
    });
  }
});
