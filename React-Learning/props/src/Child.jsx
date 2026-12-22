

function Child({showMessage}) {
    return (
        <div>
            <h2>Child Component</h2>
            <button onClick={() => showMessage("Hello from Child Component!")}>
                onclick
            </button>

        </div>
    );
}

export default Child;