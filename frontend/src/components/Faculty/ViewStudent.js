import React from 'react'
import Sidebar from './FacultySideBar';
import ViewStudentBody from './ViewStudentBody';

function ViewStudent() {
    return (
        <div className="d-flex">
            <div>
                <Sidebar />
            </div>
            <div className="d-flex flex-column flex-grow-1" style={{ width: "40rem" }}>
                <h4 className="m-5 mt-4 mb-1 text-success">View Students</h4>
                <div className="m-4 mb-4 border-bottom border-3 rounded-5" />
                <ViewStudentBody />
            </div>
        </div>
    )
}

export default ViewStudent