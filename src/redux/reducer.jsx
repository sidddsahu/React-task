import { CREATE_FOLDER, CREATE_FILE, DELETE_FILE, DELETE_FOLDER } from "./action";

const initialState ={
    files:{
        root:{
            folder:[],
            files:[]
        },
    },
};


const fileExplorerReducer = (state = initialState, action) => {
    switch(action.type){
        case CREATE_FOLDER:
            if(!state.files[action.payload.path]){
                state.files[action.payload.path] = {folders:[], files:[]};
            }
            return{
                ...state,
                files:{
                    ...state.files,
                    [action.payload.path]:{
                        ...state.files[action.payload.path],
                        folder:[...state.files[action.payload.path].folder, action.payload.folderName],
                    },
                },
            };

            case CREATE_FILE:
                return{
                    ...state,
                    files:{
                        ...state.files,
                        [action.payload.path]:{
                            ...state.files[action.payload.path],
                            files:[...state.files[action.payload.path].folder, action.payload.fileName],
                        },
                    },
                };

                case DELETE_FILE:
                    return{
                        ...state,
                        files:{
                            ...state.files,
                            [action.payload.path]:{
                                ...state.files[action.payload.path],
                               files:state.files[action.payload.path].files.filter(
                                (file) => file !== action.payload.filename
                               ),
                            },
                        },
                    };


                    case DELETE_FOLDER:
                    return{
                        ...state,
                        files:{
                            ...state.files,
                            [action.payload.path]:{
                                ...state.files[action.payload.path],
                               folder:state.files[action.payload.path].folder.filter(
                                (folder) => folder !== action.payload.folderName
                               ),
                            },
                        },
                    };

                    default:
                        return state;
    };
};

export default fileExplorerReducer;

