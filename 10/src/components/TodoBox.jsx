import React from 'react';
import Spinner from './Spinner.jsx';
import TodoForm from './TodoForm.jsx';
// BEGIN
import {
  useGetTasksQuery,
  useAddTaskMutation,
  useDeleteTaskMutation,
} from '../services/tasksApi.js';
// END

const TodoBox = () => {
  // BEGIN
  const { data, isLoading, isFetching } = useGetTasksQuery();
  const [addTask] = useAddTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  const tasks = data ?? [];
  // END

  const handleDeleteTask = (event, id) => {
    event.preventDefault();
    // BEGIN
    deleteTask(id);
    // END
  };

  const handleSubmitForm = (event, newTaskText) => {
    event.preventDefault();
    // BEGIN
    addTask(newTaskText);
    // END
  };

  const renderTodo = () => (
    <TodoForm
      submitHandler={handleSubmitForm}
    />
  );

  // BEGIN
  if (isLoading || isFetching) return <Spinner />;
  // END


  return (
    <div>
      <div className="mb-3">
        {renderTodo()}
      </div>
      <div>
        {tasks.map((task) => (
          <div key={task.id} className="row">
            <div className="col-1">
              {task.id}
            </div>
            <div className="col">
              <a href="" className="todo-task" onClick={(event) => handleDeleteTask(event, task.id)}>{task.text}</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoBox;
