
const Students = ({students}) => {

    return(
        <div>
            <h1>Items List</h1>

            {
                students.map((student) => {
                    return(
                        <div>
                            <h2>{student.product}</h2>
                            <p>student.price</p>
                            <p>student.Category</p>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Students;