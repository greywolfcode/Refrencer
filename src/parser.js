const book_num_regex = "([1-3])"; //number (1, 2, or 3) at start of book
const optional_verse_range_regex = "(-\d{1, 3})?"; //optional verse range (i.e. 1-4);

const refrence_regex = "/" //start of regex
  "\b" + //want start of new word to avoid strange edgecases
  book_num_regex + "?" + //book num is optional
  "([a-z])" + //book name; set to all lowercase before regex
  "\.?" + //optional period after book name fore abbreviations
  "(\d{1, 3})" + //chapter number, 1, 2, or 3 digits
  ":" + //chapter/verse seperator
  "(\d{1, 3})" + //starting verse; largest verse is 3 digits
  optional_verse_range_regex +
  "/g"; //end of regex; search every occurance


function parse_message(text) {
  const formatted_text = text.toLowerCase().replace("/\s/g");
  const refrences = [...formatted_text.matchAll(refrence_regex)];

  const results = refrences.map(match => {
    //first value is entire sequence
    const book_num = match[1] !== undefined ? match[1] : "";
    const book_name_string = book_num + match[2];

    //return if book name is not valid
    if (!books.keys().contains(book_name_string) && !books_abbrev.keys().contains(book_name_string))
    {
      return null;
    }
    const book_name = books.keys().contains(book_name) ? books.get(book_name_string) : books_abbrev.get(book_name_string);

    const chapter_num = parseInt(match[3], 10); //specify base 10

    //return if wrong number of chapters
    if (bible_chapters.get(book) != chapter_num)
    {
      return null;
    }

    const start_verse = parseInt(match[4], 10); 
    const end_verse = match[5] !== undefined ? parseInt(match[5].substring(1), 10) : start_verse; 

    return {
      "string": match[0],
      "book": book_name,
      "chapter": chapter_num,
      "start_verse": start_verse,
      "end_verse": end_verse
    }
  });
}


function blb_link_creator(bible_data)
{
  let link = "https://www.blueletterbible.org/" + current_version + "/";
  link += blb_book_names.get(bible_data["book"]) + "/";
  link += bible_data["chapter"] + "/";
  link += bible_data["start_verse"] + "-" + bible_data["end_verse"] +"/";
  link += "s_10" + bible_data["start_verse"]; //This value does soemthign with location on page; defaults to this

  return {"ref_string": bible_data["string"], "link": link};
}