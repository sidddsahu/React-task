export const CREATE_FOLDER = 'CREATE_FOLDER'
export const CREATE_FILE = 'CREATE_FILE'

export const DELETE_FILE = 'DELETE_FILE'
export const DELETE_FOLDER = 'CREATE_FOLDER'


export const createFolder = (path, filename) => ({
    type: CREATE_FOLDER,
    payload: {path, filename}
})

export const createfile = (path, filename) => ({
    type: CREATE_FILE,
    payload: {path, filename}
})

export const deleteFile = (path, filename) => ({
    type: DELETE_FILE,
    payload: {path, filename}
})


export const deleteFolder = (path, filename) => ({
    type: DELETE_FOLDER,
    payload: {path, filename}
})
