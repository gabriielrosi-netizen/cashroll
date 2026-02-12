(function(){
  // year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // FAQ accordion
  var qs = document.querySelectorAll(".faq-q");
  qs.forEach(function(btn){
    btn.addEventListener("click", function(){
      var expanded = btn.getAttribute("aria-expanded") === "true";
      qs.forEach(function(b){
        b.setAttribute("aria-expanded","false");
        var a = b.nextElementSibling;
        if (a && a.classList.contains("faq-a")) a.style.display = "none";
        var c = b.querySelector(".chev");
        if (c) c.textContent = "+";
      });
      if (!expanded){
        btn.setAttribute("aria-expanded","true");
        var ans = btn.nextElementSibling;
        if (ans && ans.classList.contains("faq-a")) ans.style.display = "block";
        var chev = btn.querySelector(".chev");
        if (chev) chev.textContent = "–";
      }
    });
  });

  // Lightbox
  var lb = document.querySelector(".lightbox");
  var lbImg = document.querySelector(".lightbox-img");
  var lbClose = document.querySelector(".lightbox-close");
  function openLB(src, alt){
    if (!lb || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = alt || "";
    lb.style.display = "grid";
    lb.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
  }
  function closeLB(){
    if (!lb || !lbImg) return;
    lb.style.display = "none";
    lb.setAttribute("aria-hidden","true");
    lbImg.src = "";
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-lightbox]").forEach(function(a){
    a.addEventListener("click", function(e){
      e.preventDefault();
      openLB(a.getAttribute("href"), a.querySelector("img") ? a.querySelector("img").alt : "");
    });
  });
  if (lbClose) lbClose.addEventListener("click", closeLB);
  if (lb) lb.addEventListener("click", function(e){
    if (e.target === lb) closeLB();
  });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape") closeLB();
  });
})();
