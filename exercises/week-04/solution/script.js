// W4 解答：即時搜尋

// 1. 找到要用的元素
const input = document.getElementById("search");
const rows = document.querySelectorAll("tbody tr");
const countText = document.getElementById("count");

// 2. 篩選表格的函式
function filterRows() {
  // 2-1 輸入的字，轉小寫（大小寫都找得到）
  const keyword = input.value.toLowerCase();
  let count = 0;

  // 2-2 一列一列檢查
  rows.forEach(function (row) {
    const text = row.textContent.toLowerCase();

    // 2-3 有包含就顯示，沒有就隱藏
    if (text.includes(keyword)) {
      row.hidden = false;
      count = count + 1;
    } else {
      row.hidden = true;
    }
  });

  // 進階：顯示筆數
  countText.textContent = "找到 " + count + " 筆";
}

// 3. 每打一個字就篩選一次
input.addEventListener("input", filterRows);

// 4. 一打開頁面就先算一次筆數
filterRows();
