let contacts = [
  {
    name: "Nguyễn Việt Hưng",
    phone: "0969728040",
    email: "viethung@email.com",
  },
  {
    name: "Nghêm Đình Bình",
    phone: "0912345678",
    email: "dinhbinh@email.com",
  },
  {
    name: "Nam Khánh",
    phone: "0923456789",
    email: "namkhanh@email.com",
  },
  {
    name: "Gia Bách",
    phone: "0934567890",
    email: "giabach@email.com",
  },
  {
    name: "Minh Hiếu",
    phone: "0945678901",
    email: "minhhieu@email.com",
  },
];

let editIndex = -1;

const form = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const phoneInput = document.getElementById("contact-phone");
const emailInput = document.getElementById("contact-email");
const tbody = document.getElementById("contact-tbody");
const btnSubmit = document.querySelector(".btn-add");

function renderContacts() {
  tbody.innerHTML = "";

  contacts.forEach((contact, index) => {
    let row = `
      <tr>
        <td>${index + 1}</td>
        <td>${contact.name}</td>
        <td>${contact.phone}</td>
        <td>${contact.email}</td>
        <td>
          <div class="action-buttons">
            <button onclick="editContact(${index})" class="btn-edit">Sửa</button>
            <button onclick="deleteContact(${index})" class="btn-delete">Xóa</button>
          </div>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function validate(name, phone, email) {
  if (!name || !phone || !email) {
    alert("Vui lòng nhập đầy đủ thông tin");
    return false;
  }

  let phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone)) {
    alert("Số điện thoại không hợp lệ");
    return false;
  }
  return true;
}

function editContact(index) {
  let contact = contacts[index];

  nameInput.value = contact.name;
  phoneInput.value = contact.phone;
  emailInput.value = contact.email;

  editIndex = index;
  btnSubmit.textContent = "Cập nhật";
}
function deleteContact(index) {
  let confirmDelete = confirm("Bạn có chắc chắn muốn xóa liên hệ này k");

  if (confirmDelete) {
    contacts.splice(index, 1);
    alert("Xóa liên hệ thành công");
    renderContacts();
  }
}

renderContacts();