const logger = (store) => (next) => (action) => {
  console.group(action.type);
  console.info("dispatching", action);
  const result = next(action);
  console.log("next state", store.getState());
  console.groupEnd();
  return result;
};

const addDate = (store) => (next) => (action) => {
  // BEGIN (write your solution here)
  if (action.type === 'TASK_ADD') {
    const date = new Date().toLocaleDateString('ru-RU');
    const { task } = action.payload;

    const updatedAction = {
      ...action,
      payload: {
        task: {
          ...task,
          text: `Задача на ${date}: ${task.text}`,
        },
      },
    };

    return next(updatedAction);
  }

  return next(action);
  // END
};

export default { logger, addDate };
