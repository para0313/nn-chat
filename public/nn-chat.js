'use strict'
// スクロール位置を保存
window.addEventListener('pagehide', () => {
  sessionStorage.setItem('scrollY', window.scrollY);
});

// 保存したスクロール位置に戻す
window.addEventListener('load', () => {
  const scrollY = sessionStorage.getItem('scrollY');

  if (scrollY !== null) {
    window.scrollTo(0, Number(scrollY));
    sessionStorage.removeItem('scrollY');
  }
});

// エンターキー と Ctrlキー(Macの場合はCommandキー)を押していたら送信
const formElement = document.forms['message-form'];
const textareaElement = formElement.elements['content'];
textareaElement.addEventListener('keydown', (event) => {
  // 送信キーを押したら
  if (isPressedSubmitKey(event)) {
    // キーボード入力をキャンセルして送信
    event.preventDefault();
    formElement.submit();
  }
});

// 送信キーを押しているか判定
function isPressedSubmitKey(event) {
  if (event.key !== 'Enter') {
    return false;
  }
  if (event.ctrlKey) {
    return true;
  }
  // MacのCommandキーはmetaKeyという名前
  if (event.metaKey) {
    return true;
  }
}

// ツールチップの有効化
const tooltipTriggerElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
tooltipTriggerElements.forEach((tooltipTriggerElement) => {
  new bootstrap.Tooltip(tooltipTriggerElement);
});