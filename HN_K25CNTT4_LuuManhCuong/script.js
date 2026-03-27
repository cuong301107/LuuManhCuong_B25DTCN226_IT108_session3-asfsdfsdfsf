const employeeList = [
  {
    name: "Nguyễn Văn An",
    Dob: "12/05/1990",
    email: "an.nguyen@company.vn",
    address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
  },
  {
    name: "Trần Thị Bích",
    Dob: "23/08/1995",
    email: "bich.tran@company.vn",
    address: "45 Nguyễn Huệ, Quận 1, TP. HCM",
  },
  {
    name: "Nguyễn Văn An",
    Dob: "12/05/1990",
    email: "an.nguyen@company.vn",
    address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
  },
  {
    name: "Trần Thị Bích",
    Dob: "23/08/1995",
    email: "bich.tran@company.vn",
    address: "45 Nguyễn Huệ, Quận 1, TP. HCM",
  },
  {
    name: "Nguyễn Văn An",
    Dob: "12/05/1990",
    email: "an.nguyen@company.vn",
    address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
  },
  {
    name: "Trần Thị Bích",
    Dob: "23/08/1995",
    email: "bich.tran@company.vn",
    address: "45 Nguyễn Huệ, Quận 1, TP. HCM",
  },
];

const formRender = document.querySelector("#tableBody");

const inputName = document.querySelector("#inputName");
const inputDob = document.querySelector("#inputDob");
const inputEmail = document.querySelector("#inputEmail");
const inputAddress = document.querySelector("#inputAddress");
const btnSubmit = document.querySelector("#btnSubmit");

const formTitle = document.querySelector("#formTitle");
const totalBadge = document.querySelector("#totalBadge");

let editIndex = null;

// save localStorage
function saveLocal() {
  localStorage.setItem("employeeList", JSON.stringify(employeeList));
}
// Render
function renderEmployee() {
  formRender.innerHTML = "";
  employeeList.forEach((element, index) => {
    formRender.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td class="td-name">${element.name}</td>
        <td>${element.Dob}</td>
        <td class="td-email">${element.email}</td>
        <td>${element.address}</td>
        <td>
          <div class="td-actions">
            <button class="btn btn-sm btn-edit fix-btn" data-index="${index}">✏ Sửa</button>
            <button class="btn btn-sm btn-delete delete-btn" data-index="${index}">✕ Xóa</button>
          </div>
        </td>
      </tr>
    `;
  });
  // sửa
  document.querySelectorAll(".fix-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      editIndex = btn.dataset.index;
      let emp = employeeList[editIndex];
      inputName.value = emp.name;
      inputDob.value = emp.Dob;
      inputEmail.value = emp.email;
      inputAddress.value = emp.address;
      formTitle.textContent = "Cập nhật nhân viên";
      btnSubmit.textContent = "Cập nhật";
    });
  });
  //xóa
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      let idx = btn.dataset.index;
      if (confirm("Bạn có chắc muốn xóa nhân viên này?")) {
        employeeList.splice(idx, 1);
        saveLocal();
        renderEmployee();
      }
    });
  });
}

// Thêm
btnSubmit.addEventListener("click", (event) => {
  event.preventDefault();
  //   if (!inputName.value || !inputDob.value || !inputEmail.value) {
  //     alert("Không được để trống các trường bắt buộc!");
  //     return;
  //   }

  let emp = {
    name: inputName.value,
    Dob: inputDob.value,
    email: inputEmail.value,
    address: inputAddress.value,
  };

  if (editIndex !== null) {
    employeeList[editIndex] = emp;
    editIndex = null;
    formTitle.textContent = "Thêm nhân viên mới";
    btnSubmit.textContent = "Thêm nhân viên";
  } else {
    employeeList.push(emp);
  }

  // reset form
  inputName.value = "";
  inputDob.value = "";
  inputEmail.value = "";
  inputAddress.value = "";

  saveLocal();
  renderEmployee();
});
renderEmployee();
