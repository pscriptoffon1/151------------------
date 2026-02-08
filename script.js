const inp1 = document.getElementById('inp1');
const inp2 = document.getElementById('inp2');
const inp3 = document.getElementById('inp3');
const res1 = document.getElementById('res1');
const addBtn = document.getElementById('addBth');

let list = [];
let hyy = list;
let todos = list;
let todoList = res1;

function addlIST() {
    const text1 = inp1.value.trim();
    const text2 = inp2.value.trim();
    const text3 = inp3.value.trim();

    if (text1 && text2 && text3) {
        hyy.push({
            id: 1,
            text1: text1,
            text2: text2,
            text3: text3,
            completed: false,
            date: Date.now(),
            balance: 0
        });

        inp1.value = '';
        inp2.value = '';
        inp3.value = '';

        renderList();
    }
}

function renderList() {
    res1.innerHTML = '';

    hyy.forEach((check, index) => {
        const div = document.createElement('div');
        div.className = 'card mb-3 border-0';
        div.style.borderRadius = '16px';
        div.style.background = '#baeaff';
        div.style.boxShadow = '0 5px 15px rgba(0,0,0,0.05)';
        div.style.transition = 'all 0.3s ease';

        div.innerHTML = `
        <div class="card-body p-3">
            <div class="row align-items-center">
                
                <div class="col-md-5">
                    <h6 class="mb-0" style="font-weight: 700; color: #333;">${check.text1}</h6>
                    <p class="mb-0 text-muted small">${check.text2}</p>
                    <small class="text-primary" style="font-size: 0.75rem;">${check.text3}</small>
                </div>

                <div class="col-md-3 text-center">
                    <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#modal${index}">
                      Управление долгом
                    </button>

                    <div class="modal fade" id="modal${index}" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                      <div class="modal-dialog">
                        <div class="modal-content">
                          <div class="modal-header">
                            <h1 class="modal-title fs-5" id="staticBackdropLabel">Управление долгом</h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                          </div>
                          <div class="modal-body">
                            <div class="card border-0 shadow-sm mb-4" style="border-radius: 20px; background: #f8f9fa;">
                                <div class="card-body p-4 text-start">
                                    <h5 class="mb-3" style="font-weight: 700; color: #2d3436;">Добавить долгов</h5>

                                    <big class="mb-3"  style="font-weight: 700; color: #2d3436;">₽ Счёт <b class="res4-${index}">${check.balance}</b></big>
                                    <div class="input-group mb-3 shadow-sm" style="border-radius: 12px; overflow: hidden;">
                                        <span class="input-group-text border-0 bg-white text-muted">₽</span>
                                        <input class="form-control border-0 p-3" id="inp4-${index}" type="number" placeholder="Введите сумму..." style="font-weight: 600;">
                                    </div>

                                    <div class="row g-2">
                                        <div class="col-6 col-md-3">
                                            <button class="btn btn-danger w-100 py-2 shadow-sm" onclick="f1(${index})" style="border-radius: 12px; font-weight: 600;">
                                                Пополнить
                                            </button>
                                        </div>
                                        <div class="col-6 col-md-3">
                                            <button class="btn btn-outline-dark w-100 py-2" onclick="f2(${index})" style="border-radius: 12px; font-weight: 600;">
                                                Снять
                                            </button>
                                        </div>
                                        <div class="col-6 col-md-6">
                                            <button class="btn btn-light w-100 py-2 border" onclick="f3(${index})" style="border-radius: 12px; font-weight: 600;">
                                                Баланс
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                          </div>
                          <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                          </div>
                        </div>
                      </div>
                    </div>
                </div>

                <div class="col-md-2 text-center">
                    <b><big><big class="res4-${index}" style="font-weight: 700; color: #2d3436;">${check.balance}</big></big></b><big><b>.0 ₽ (Долг)</b></big>
                </div>

                <div class="col-md-2 text-end">
                    <button class="btn btn-outline-danger btn-sm border-0" 
                            onclick="deleteTodo(${index})" 
                            style="font-weight: 600;">
                        Удалить
                    </button>
                </div>

            </div>
        </div>
        `;

        todoList.appendChild(div);
    });

    // Обновляем общую сумму при каждой перерисовке
    updateTotal1();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    renderList();
    updateTotal1();
}

addBtn.addEventListener('click', addlIST);

function updateRes4(index) {
    document.querySelectorAll(`.res4-${index}`).forEach(el => el.textContent = hyy[index].balance);
}

function updateTotal1() {
    let totalSum = 0;
    hyy.forEach((item) => {
        totalSum += Number(item.balance);
    });

    const display = document.getElementById('totalBalance');
    if (display) {
        display.innerHTML = totalSum;
    }
}

function f1(index) {
    let b = Number(document.getElementById(`inp4-${index}`).value);
    hyy[index].balance += b;
    updateRes4(index);
    updateTotal1();
}

function f2(index) {
    let b = Number(document.getElementById(`inp4-${index}`).value);
    hyy[index].balance -= b;
    if (hyy[index].balance < 0) hyy[index].balance = 0;
    updateRes4(index);
    updateTotal1();
}

