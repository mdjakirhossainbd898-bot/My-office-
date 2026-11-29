// ===== সেটিংস: এখানে নিজের তথ্য বসান =====
const WHATSAPP_NUMBER = "8801700000000"; // দেশ কোডসহ, + ছাড়া

// মোবাইল মেনু
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// প্রজেক্ট ফিল্টার
const chips = document.querySelectorAll(".chip");
const projects = document.querySelectorAll(".project");
document.getElementById("filters").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  chips.forEach((c) => c.classList.toggle("active", c === chip));
  const f = chip.dataset.filter;
  projects.forEach((p) => {
    p.hidden = !(f === "all" || p.dataset.cat === f);
  });
});

// প্রজেক্ট মডাল
const modal = document.getElementById("modal");
function closeModal() {
  modal.hidden = true;
}
projects.forEach((p) => {
  p.tabIndex = 0;
  const open = () => {
    document.getElementById("mTitle").textContent = p.dataset.title;
    document.getElementById("mBy").textContent = p.dataset.by;
    document.getElementById("mDesc").textContent = p.dataset.desc;
    modal.hidden = false;
    document.getElementById("modalX").focus();
  };
  p.addEventListener("click", open);
  p.addEventListener("keydown", (e) => {
    if (e.key === "Enter") open();
  });
});
document.getElementById("modalX").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// বিকাশ নম্বর কপি
document.getElementById("copyBtn").addEventListener("click", async () => {
  const num = document.getElementById("bkashNum").textContent.replace(/\D/g, "");
  const msg = document.getElementById("copyMsg");
  try {
    await navigator.clipboard.writeText(num);
    msg.textContent = "নম্বর কপি হয়েছে।";
  } catch (err) {
    msg.textContent = "কপি হয়নি। নম্বরটি চেপে ধরে কপি করুন।";
  }
});

// যোগাযোগ ফর্ম: হোয়াটসঅ্যাপে পাঠানো
document.getElementById("sendWa").addEventListener("click", () => {
  const name = document.getElementById("fName").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const text = document.getElementById("fMsg").value.trim();
  const msg = document.getElementById("formMsg");
  if (!name || !text) {
    msg.textContent = "নাম ও কাজের বিবরণ লিখুন।";
    return;
  }
  const body = `নাম: ${name}\nমোবাইল: ${phone || "দেননি"}\nবার্তা: ${text}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
  msg.textContent = "হোয়াটসঅ্যাপ খোলা হচ্ছে।";
});

// ফুটারের বছর
document.getElementById("year").textContent = new Date().getFullYear().toLocaleString("bn-BD", { useGrouping: false });
