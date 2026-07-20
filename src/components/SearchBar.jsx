import { useState } from "react";

function SearchBar({ onSearch }) {

const [text,setText]=useState("");

function handleSubmit(e){

e.preventDefault();

if(!text.trim()) return;

onSearch(text);

setText("");

}

return(

<form onSubmit={handleSubmit}>

<input

type="text"

placeholder="Search Movies..."

value={text}

onChange={(e)=>setText(e.target.value)}

/>

<button>

Search

</button>

</form>

)

}

export default SearchBar;