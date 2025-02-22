import React from 'react'
import { ListGroup } from 'react-bootstrap';

const DirectoryTree = ({files, selectedPath, setSelectedPath}) => {
    const renderDirectoryTree = (path = 'root') =>{
        const folders = files[path]?.folders || [];

  return folders.map((folder, index) =>{
    <ListGroup.Item key={index} onClick={()=> setSelectedPath(path === 'root' ? folder: `${path}/${folder}`)}
    active = {selectedPath === (path ==='root' ? folder : `${path}/${folder}`)}
     >
     {folder}
     </ListGroup.Item>
  })
}

return <ListGroup>{renderDirectoryTree()}</ListGroup>
}



export default DirectoryTree