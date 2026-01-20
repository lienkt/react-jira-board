function AddTaskModal() {


  return null
  return (
    <div
      className="fixed flex inset-0 bg-black/40 items-center justify-center"
    >
      <div className="bg-white rounded-xl p-6 w-full max-w-md">
        <h3 id="modalTitle" className="text-lg font-bold mb-4">
          Add Task
        </h3>
        <form id="taskForm" className="space-y-4">
          <input type="hidden" id="taskId" />
          <div>
            <label className="text-sm">Title</label>
            <input id="title" className="w-full border rounded p-2"  />
          </div>

          <div>
            <label className="text-sm">Description</label>
            <textarea className="w-full border rounded p-2"></textarea>
          </div>
         
          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              className="px-4 py-2 border rounded cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>

  )
}

export default AddTaskModal