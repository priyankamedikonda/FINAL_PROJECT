/* =======================
   Global Variables
======================= */
:root {
  --success-color: #28a745;
  --success-dark: #218838;
  --error-color: #dc3545;
  --error-dark: #c82333;
  --info-color: #007bff;
  --info-dark: #0056b3;
  --primary-color: #4e54c8;
  --toast-radius: 10px;
  --toast-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  --transition-speed: 0.35s;
}

/* =======================
   Toggle Menu Button Animation
======================= */
.menu-toggle {
  cursor: pointer;
  transition: transform var(--transition-speed) ease;
}

.menu-toggle.active {
  transform: rotate(90deg) scale(1.1);
}

/* =======================
   Input Feedback
======================= */
input,
textarea {
  outline: none;
  border: 2px solid transparent;
  transition: all var(--transition-speed) ease;
  border-radius: 6px;
  padding: 0.6rem;
  font-size: 0.95rem;
}

input:focus,
textarea:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 8px rgba(78, 84, 200, 0.3);
}

input.success,
textarea.success {
  border-color: var(--success-color);
  background: #71f1c0ff;
}

input.error,
textarea.error {
  border-color: var(--error-color);
  background: #6dc9ffff;
}

/* =======================
   Toast Alert Styles
======================= */
.toast {
  position: fixed;
  bottom: 30px;
  right: 30px;
  min-width: 280px;
  max-width: 350px;
  background: var(--primary-color);
  color: #fff;
  padding: 1rem 1.5rem;
  border-radius: var(--toast-radius);
  font-weight: 500;
  font-size: 0.95rem;
  line-height: 1.4;
  opacity: 0;
  transform: translateY(20px) scale(0.95);
  transition: opacity var(--transition-speed) ease,
              transform var(--transition-speed) ease;
  z-index: 9999;
  box-shadow: var(--toast-shadow);
  display: flex;
  align-items: center;
  gap: 12px;
  pointer-events: none;
}

/* Show animation */
.toast.show {
  opacity: 1;
  transform: translateY(0) scale(1);
  pointer-events: auto;
  animation: slideIn 0.4s ease, fadeOut 0.4s ease 4s forwards;
}

/* Toast Types */
.toast.success {
  background: linear-gradient(135deg, var(--success-color), var(--success-dark));
}

.toast.error {
  background: linear-gradient(135deg, var(--error-color), var(--error-dark));
}

.toast.info {
  background: linear-gradient(135deg, var(--info-color), var(--info-dark));
}

/* =======================
   Animations
======================= */
@keyframes slideIn {
  from {
    transform: translateY(40px) scale(0.9);
    opacity: 0;
  }
  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

@keyframes fadeOut {
  to {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
}