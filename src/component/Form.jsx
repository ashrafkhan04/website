import React from "react";

export const Form = () => {
  return (
    <div>
      <form>
        <div class="mb-3">
          <label for="title" class="form-label">
            Post Title
          </label>
          <input
            type="text"
            class="form-control"
            id="title"
            aria-describedby="emailHelp"
          />
        </div>
        <div class="mb-3">
          <label for="body" class="form-label">
            Post content
          </label>
          <input
            type="text"
            class="form-control"
            id="body"
            aria-describedby="emailHelp"
          />
        </div>
        <div class="mb-3">
          <label for="tags" class="form-label">
            add tags
          </label>
          <input
            type="text"
            class="form-control"
            id="tags"
            aria-describedby="emailHelp"
          />
        </div>
        <div class="mb-3">
          <label for="reactions" class="form-label">
            Reactions
          </label>
          <input
            type="text"
            class="form-control"
            id="reactions"
            aria-describedby="emailHelp"
          />
        </div>
        <div class="mb-3">
          <label for="body" class="form-label">
            
          </label>
          <input
            type="text"
            class="form-control"
            id="body"
            aria-describedby="emailHelp"
          />
        </div>

        <button type="submit" class="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
};
