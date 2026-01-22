

function Button2() {

    // const handleClick = () => console.log("ouch");
    // const handleClick2 = (name) => console.log(`${name} stop clicking me`);

    const handleClick = (e) => e.target.textContent = "ouch";

    return (
        <button onDoubleClick={(e) => handleClick(e)}>click me</button>
    );
}

export default Button2