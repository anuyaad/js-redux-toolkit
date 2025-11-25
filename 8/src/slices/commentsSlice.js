import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";
import { actions as usersActions } from "./usersSlice.js";
import { actions as postsActions } from "./postsSlice.js";

const commentsAdapter = createEntityAdapter();

const initialState = commentsAdapter.getInitialState();

const commentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    addComments: commentsAdapter.addMany,
    addComment: commentsAdapter.addOne,
  },
  // BEGIN (write your solution here)
  extraReducers: (builder) => {
    // Удаляем комментарии автора при удалении пользователя
    builder.addCase(usersActions.removeUser, (state, action) => {
      const userId = action.payload;
      const remainingComments = Object.values(state.entities).filter(
        (comment) => comment.author !== userId
      );
      commentsAdapter.setAll(state, remainingComments);
    });

    // Удаляем комментарии поста при удалении поста
    builder.addCase(postsActions.removePost, (state, action) => {
      const post = action.payload;
      const remainingComments = Object.values(state.entities).filter(
        (comment) => !post.comments.includes(comment.id)
      );
      commentsAdapter.setAll(state, remainingComments);
    });
  }
  // END
});

export const { actions } = commentsSlice;
export const selectors = commentsAdapter.getSelectors(
  (state) => state.comments
);
export default commentsSlice.reducer;
