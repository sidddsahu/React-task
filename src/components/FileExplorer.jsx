import React, { useState } from 'react'
import { Button, Col, Container, Form, Row } from 'react-bootstrap'
import DirectoryTree from './DirectoryTree'
import { useDispatch, useSelector } from 'react-redux'
import { createFolder, createfile, deleteFile, deleteFolder } from '../redux/action'
import FileContent from './FileContent'

const FileExplorer = () => {
    const dispatch = useDispatch();
    const files = useSelector(state => state.files);

    const [newFolderName, setNewFolderName] = useState('')
    const [newFileName, setNewFileName] = useState('')
    const [selectedPath, setSelectedPath] = useState('root')


    const handleCreateFolder = () => {
        if (newFolderName.trim() === '') return;
        dispatch(createFolder(selectedPath, newFolderName));
        setNewFolderName('');
    };

    const handleCreateFile = () => {
        if (newFileName.trim() === '') return;
        dispatch(createfile(selectedPath, newFileName));
        setNewFolderName('');
    };

    const handleDeleteFile = (fileName) => {
        dispatch(deleteFile(selectedPath, fileName));
    }

    const handleDeleteFolder = (folderName) => {
        dispatch(deleteFolder(selectedPath, folderName))
    }

    return (
        < Container>

            <Row>
                <Col sm={4} className='shadow-lg py-5'>
                    <h3>Directories</h3>
                    <Form>
                        <Form.Control
                            type='text'
                            placeholder='New Folder'
                            value={newFolderName}
                            onChange={(e) => setNewFolderName(e.target.value)} />
                        <Button className='mb-2' onClick={handleCreateFolder}>Create Folder</Button>

                        <Form.Control
                            type='text'
                            placeholder='New Folder'
                            value={newFileName}
                            onChange={(e) => setNewFileName(e.target.value)} />
                        <Button onClick={handleCreateFile}>Create File</Button>
                    </Form>

                </Col>

                <Col sm={7} className='shadow-lg  mt-5 py-4 ms-3'>
                    <h3 className='mb-4 '>Files in {selectedPath}</h3>
                    <FileContent
                        files={files[selectedPath] ? files[selectedPath].files : []}
                        folder={files[selectedPath] ? files[selectedPath].folder : []}
                        onDeleteFile={handleDeleteFile}
                        onDeleteFolder={handleDeleteFolder}
                    />
                </Col>
            </Row>
        </Container>
    )
}

export default FileExplorer;