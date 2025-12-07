let bookLists = [
  { id: "B01", bookName: "JavaScript Cơ Bản", author: "Nam", year: 2021 },
  { id: "B02", bookName: "HTML & CSS", author: "Lan", year: 2020 },
  { id: "B03", bookName: "React JS", author: "Hùng", year: 2022 },
  { id: "B04", bookName: "Node.js Toàn Tập", author: "Linh", year: 2023 },
];

let choice;
do {
  choice = prompt(
    "===== QUẢN LÝ SÁCH =====\n" +
      "1. Thêm sách mới\n" +
      "2. Hiển thị danh sách sách\n" +
      "3. Tìm sách theo tên\n" +
      "4. Xóa sách theo ID\n" +
      "5. Thoát\n" +
      "Nhập lựa chọn (1-5):"
  );
  switch (choice) {
    case "1":
      // Thêm sách mới
      let id = prompt("Nhập ID : ");
      let bookName = prompt("Nhập tên sách : ");
      let author = prompt("Nhập tên tác giả : ");
      let year = prompt("Nhập năm xuất bản : ");

      let bookList = {
        id: id,
        bookName: bookName,
        author: author,
        year: year,
      };
      bookLists.push(bookList);
      break;
    case "2":
      // Hiển thị danh sách sách
      console.log("===== DANH SÁCH SÁCH =====");
      for (let i = 0; i < bookLists.length; i++) {
        console.log(
          i +
            1 +
            `.ID : ${bookLists[i].id}
    Tên sách :${bookLists[i].bookName}
    Tác giả : ${bookLists[i].author}
    Năm xuất bản :${bookLists[i].year}`
        );
      }
      break;
    case "3":
      //Tìm kiếm sách theo tên
      let searchBook = prompt("Nhập tên sách tìm kiếm: ").toLowerCase();
      let found = false;
      for (let i = 0; i < bookLists.length; i++) {
        if (bookLists[i].bookName.toLowerCase().includes(searchBook)) {
          found = true;
          console.log(`Tên sách bạn muốn tìm kiếm là : ${searchBook}`);
        }
      }
      if (!found) {
        console.log("Tên sách bạn tìm không đúng,vui lòng thử lại!!");
      }
      break;
    case "4":
      // Xóa sách theo ID
      let deleteId = prompt("Nhập ID cần xoá: ");
      let deleted = false;
      for (let i = 0; i < bookLists.length; i++) {
        if (bookLists[i].id === deleteId) {
          bookLists.splice(i, 1);
          deleted = true;
          console.log(`Tên sách (ID) bạn muốn xoá là : ${deleteId}`);
          break;
        }
      }
      if (!deleted) {
        console.log(`Không tìm thấy ID bạn muốn xoá ,xin vui lòng thử lại!!`);
      }
      console.log("=== Danh sách sách hiện tại ===");
      for (let i = 0; i < bookLists.length; i++) {
        console.log(
          i +
            1 +
            `.ID : ${bookLists[i].id}
    Tên sách :${bookLists[i].bookName}
    Tác giả : ${bookLists[i].author}
    Năm xuất bản :${bookLists[i].year}`
        );
      }
      break;
    case "5":
      // Thoát chương trình
      console.log("Thoát chương trình. Tạm biệt!");
      break;
    default:
      console.log("Lựa chọn không hợp lệ, vui lòng nhập lại!");
      break;
  }
} while (choice !== "5");
