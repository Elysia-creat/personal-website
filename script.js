/* 李象军个人网站：根据当前页面同步顶部导航的选中状态 */
(function () {
  var currentFile = window.location.pathname.split("/").pop() || "index.html";
  var currentPage = decodeURIComponent(currentFile).toLowerCase();

  // 直接访问目录地址时，默认按首页处理
  if (!currentPage.endsWith(".html")) {
    currentPage = "index.html";
  }

  document.querySelectorAll(".menu a").forEach(function (link) {
    var href = link.getAttribute("href") || "";
    var target = href.split("/").pop().split("#")[0].split("?")[0].toLowerCase();
    var isCurrent = target === currentPage;

    link.classList.toggle("active", isCurrent);

    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
})();
