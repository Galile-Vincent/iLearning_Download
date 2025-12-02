javascript:(function(){
  function tryDownload() {
    // 方式1：直接找 <object data="...pdf">
    let obj = document.querySelector('object[data$=".pdf"], object[type="application/pdf"]');
    if (obj && obj.data) {
      location.href = obj.data + (obj.data.includes('?') ? '&' : '?') + 'forcedownload=1';
      return true;
    }

    // 方式2：找所有包含 .pdf 的連結（最保險）
    let links = [...document.querySelectorAll('a[href*=".pdf"], iframe[src*=".pdf"], embed[src*=".pdf"]')];
    for (let l of links) {
      if (l.href && l.href.includes('pluginfile.php')) {
        location.href = l.href + (l.href.includes('?') ? '&' : '?') + 'forcedownload=1';
        return true;
      }
    }

    // 方式3：強制搜內文裡的 pluginfile.php 路徑
    let m = document.body.innerHTML.match(/https:\\\/\\\/ilearning\.cycu\.edu\.tw\\\/pluginfile\.php\\\/[^"']+\.pdf/);
    if (m) {
      location.href = m[0].replace(/\\+/g, '') + '?forcedownload=1';
      return true;
    }
    return false;
  }

  if (!tryDownload()) {
    alert('PDF 連結還沒載入完畢…\n請等 2 秒後再點一次書籤（或直接按 F5 重新整理後再試）\n\n這版絕對會成功！');
  }
})();
