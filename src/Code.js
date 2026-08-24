let current_version = "nkjv";
let reply_in_thread = true;

/**
 * Responds to a MESSAGE event in Google Chat.
 *
 * @param {Object} event the event object from Google Chat
 */
function onMessage(event) 
{
  if (event.message.slashCommand) 
  {
    switch (event.message.slashCommand.commandId) 
    {
      case 1: // /help
        return {"text": "/help: display this message\n/version; change link version\n/thread: set if the bot replies in thread or main chat"};
      case 2: // /version
        if (blb_versions.contains(event.message.argumentText))
        {
          current_version = event.message.argumentText
        }
        break;
      case 3: // /thread
        if (event.message.argumentText == "true")
        {
          reply_in_thread = true;
        }
        else if (event.message.argumentText == "false")
        {
          reply_in_thread = false;
        }
        break;        
    }
  }
  else
  {

    const refrences = parse_message(event.message.text)

    if (refrences)
    {
      return;
    }

    let message =  "";
    
    for (const refrence of refrences)
    {
      const refrence_link = blb_link_creator(refrence) 
      message += "[" + refrence_link["ref_string"] + "]" + "(" + refrence_link["link"] + ")" + "\n";
    }
    if (reply_in_thread)
    {
      return {
        "text": message,
        "thread": {
          "name": event.message.thread.name
        }
      }
    }
    else
    {
      return {
        "text": message
      }
    }
  }
}

/**
 * Responds to an ADDED_TO_SPACE event in Google Chat.
 *
 * @param {Object} event the event object from Google Chat
 */
function onAddToSpace(event) 
{
  //only show message if added with mention
  if (event.message) {
    return { "text": "Refrencer ready to find refrences" };
  }

}

/**
 * Responds to a REMOVED_FROM_SPACE event in Google Chat.
 *
 * @param {Object} event the event object from Google Chat
 */
function onRemoveFromSpace(event) {}