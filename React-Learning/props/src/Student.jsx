
const Student = ({student}) => {

    return (
        <div>
            <h2>{student.name}</h2>
            <h2>{student.age}</h2>
            <p>{student.education}</p>
            <p>
                {student.isEnrolled ? "YES" : "NO"}
            </p>
        </div>
    );
};

export default Student;
