        const task = document.getElementById('task')
        const priority = document.getElementById('priority')
        const date = document.getElementById('date')
        const tbody = document.getElementById('tbody')
        const editBtn = document.getElementById('editBtn')
        const addBtn = document.getElementById('addBtn')

        var arrayTask = [];
        var indexUpdate;

        var localStoragedata = JSON.parse(localStorage.getItem('arrayData'))
        if (localStoragedata) {
            arrayTask = localStoragedata;
        }
        displayTask();

        function Addtask() {
            var taskValue = task.value;
            var priorityValue = priority.value;
            var dateValue = date.value;

            if (taskValue.trim() == '') {
                alert("Enter a value first")
            }
            else if (priorityValue.trim() == '') {
                alert("Enter a value first")
            } else if (dateValue.trim() == '') {
                alert("Enter a value first");
            }
            else {
                var newItem = [taskValue, priorityValue, dateValue, "Pending"];
                arrayTask.push(newItem);
                displayTask();
                task.value = '';
                priority.value = '';
                date.value = '';
                status.value = '';

            }

        }
        function displayTask() {
            var taskContent = '';
            for (i = 0; i < arrayTask.length; i++) {
                var task = arrayTask[i][0];
                var priority = arrayTask[i][1];
                var date = arrayTask[i][2];
                var status = arrayTask[i][3]

                if (status == "Completed") {
                    taskContent = taskContent + `<tr>
                <td>`+ (i + 1) + `</td>
                <td>`+ task + `</td>
                <td>`+ priority + `</td>
                <td>`+ date + `</td>
                <td>`+ status + `</td>
                <td>
                    <button onclick=DeleteTask(`+ i + `)>Delete</button>

                    </td>
            </tr>`

                } else {
                    taskContent = taskContent + `<tr>
                <td>`+ (i + 1) + `</td>
                <td>`+ task + `</td>
                <td>`+ priority + `</td>
                <td>`+ date + `</td>
                <td>`+ status + `</td>
                <td>
                    <button class="mark-done" onclick="MarkDone(`+ i + `)">Mark Done</button>
                    <button onclick=editTask(`+ i + `)>Edit</button>
                    <button onclick=DeleteTask(`+ i + `)>Delete</button>

                    </td>
            </tr>`
                }


            }
            tbody.innerHTML = taskContent;
            addlocalStorage();
        }

        function DeleteTask(index) {
            const response = confirm("Are you sure want to delete?")
            if (response == true) {
                arrayTask.splice(index, 1);
                displayTask();
            }
        }
        function editTask(index) {
            task.value = arrayTask[index][0];
            priority.value = arrayTask[index][1];
            date.value = arrayTask[index][2];
            editBtn.style.display = 'block';
            addBtn.style.display = 'none';
            indexUpdate = index;
        }

        function Update() {
            var taskValue = task.value;
            var priorityValue = priority.value;
            var dateValue = date.value;
            if (taskValue.trim() == '') {
                alert("Enter a value first")
            }
            else if (priorityValue.trim() == '') {
                alert("Enter a value first")
            } else if (dateValue.trim() == '') {
                alert("Enter a value first");
            }
            else {
                var newItem = [taskValue, priorityValue, dateValue, "Pending"];
                arrayTask[indexUpdate] = newItem;
                indexUpdate = '';
                displayTask();
                task.value = '';
                priority.value = '';
                date.value = '';
                status.value = '';
                editBtn.style.display = 'none';
                addBtn.style.display = 'block';
            }

        }


        function MarkDone(index) {
            const response = confirm("Are you sure want to change pending to Completed?")
            if(response == true){
            arrayTask[index][3] = "Completed";
            displayTask();
            }
        }

        function addlocalStorage() {
            localStorage.setItem('arrayData', JSON.stringify(arrayTask))
        }