document.querySelectorAll('#checklist input').forEach(function (box) {
  var key = 'arcactprep:' + box.dataset.k;
  box.checked = localStorage.getItem(key) === '1';
  box.addEventListener('change', function () {
    localStorage.setItem(key, box.checked ? '1' : '0');
  });
});
