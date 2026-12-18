
// اختيار عناصر الصفحة
const navLinks = document.querySelectorAll(".nav-link");
const pageButtons = document.querySelectorAll(".nav-jump");
const pageSections = document.querySelectorAll(".page-section");

const logo = document.querySelector(".logo");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");


// الانتقال بين الصفحات
function showPage(pageId) {
  const targetPage = document.getElementById(pageId);

  if (!targetPage) return;

  pageSections.forEach(section => {
    section.classList.remove("active");
  });

  targetPage.classList.add("active");

  navLinks.forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });

  closeMenu();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// روابط القائمة الرئيسية
navLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    showPage(link.dataset.page);
  });
});


// أزرار الاشتراك
pageButtons.forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();
    showPage(button.dataset.page);
  });
});


// الضغط على الشعار يعيد للرئيسية
logo.addEventListener("click", event => {
  event.preventDefault();
  showPage("home");
});


// فتح وإغلاق قائمة الهاتف
function closeMenu() {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", opened);
});


// إغلاق القائمة عند الضغط خارجها
document.addEventListener("click", event => {
  if (
    !mainNav.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    closeMenu();
  }
});


// إغلاق القائمة بزر Escape
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
  }
});


// زر الاشتراكات في الواجهة الرئيسية
document.querySelectorAll('a[href="#plans"]').forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();

    showPage("home");

    setTimeout(() => {
      document.getElementById("plans").scrollIntoView({
        behavior: "smooth"
      });
    }, 100);
  });
});


// التحقق من البريد الإلكتروني
function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


// إظهار رسائل النموذج
function showMessage(message, type) {
  formFeedback.textContent = message;
  formFeedback.className = "form-feedback " + type;

  clearTimeout(showMessage.timer);

  showMessage.timer = setTimeout(() => {
    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";
  }, 5000);
}


// التحقق من نموذج التواصل
contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    showMessage("يرجى ملء جميع الحقول المطلوبة.", "error");
    return;
  }

  if (!validEmail(email)) {
    showMessage("يرجى إدخال بريد إلكتروني صحيح.", "error");
    return;
  }

  if (message.length < 10) {
    showMessage("يرجى كتابة رسالة لا تقل عن 10 أحرف.", "error");
    return;
  }

  showMessage(
    "شكراً لك " + name + "! تم استلام رسالتك بنجاح.",
    "success"
  );

  contactForm.reset();
});

// اختيار الاشتراك المناسب
const subscribeButtons = document.querySelectorAll(".subscribe-btn");

subscribeButtons.forEach(button => {
  button.addEventListener("click", function () {

    const plan = this.dataset.plan;
    const price = this.dataset.price;

    // الانتقال إلى صفحة التواصل
    showPage("contact");

    // كتابة الباقة المختارة في حقل الموضوع
    document.getElementById("subject").value =
      "الاشتراك في " + plan;

    // عرض رسالة تأكيد
    showMessage(
      "اخترت " + plan + " بسعر " + price,
      "success"
    );

  });
});