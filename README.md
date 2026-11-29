Job Application Tracker
A responsive Job Application Tracker built with semantic HTML, Tailwind CSS, DaisyUI, and Vanilla JavaScript. Track active applications, mark jobs as Interview or Rejected, toggle decisions seamlessly, filter by status tab, and remove listings with real-time dashboard counts.
Answers to Questions
1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
document.getElementById(id): Looks up a single element by its exact id attribute (without #). It is very fast and returns either the matching HTMLElement or null if nothing matches.
document.getElementsByClassName(className): Returns a live HTMLCollection of all elements that share a given class name (without .). Because it is live, if elements with that class are added to or removed from the page later, the collection updates automatically. Since it is an HTMLCollection, array methods like .forEach() are not available directly without converting it first (e.g., Array.from(...)).
document.querySelector(selector): Accepts any valid CSS selector (like .card, #total-count, button[data-tab="all"], or .card > h3) and returns only the first matching element, or null if none exists.
document.querySelectorAll(selector): Accepts any valid CSS selector and returns a static NodeList containing every matching element at the moment the query ran. Unlike HTMLCollection, a NodeList supports .forEach() out of the box and does not mutate automatically when the DOM changes later.
2. How do you create and insert a new element into the DOM?
Creating and inserting a new element usually follows three steps:
Create the node: Call document.createElement('tagName'), for example const card = document.createElement('article').
Configure its content and attributes: Add classes (card.className = 'p-6 bg-white'), set text safely (card.textContent = 'Mobile First Corp'), or attach data-* attributes (card.dataset.id = 'job-1').
Insert it into an existing parent element: Use modern DOM methods such as parent.appendChild(card), parent.append(card) (which also supports multiple nodes or text), parent.prepend(card) (to insert at the beginning), or referenceNode.before(card) / referenceNode.after(card) to place it relative to a sibling. When adding many elements at once, appending them to a document.createDocumentFragment() first avoids repeated browser reflows.
3. What is Event Bubbling? And how does it work?
Event bubbling is the default behavior in the DOM where an event triggered on a deeply nested child element travels upward ("bubbles") through each of its ancestor elements all the way up to document and window.
For example, if you click an INTERVIEW <button> inside a job <article> inside <div id="jobs-container">:
The click event fires first on the <button> itself (event.target stays the <button>).
Next, the same event triggers any click listeners on the <article> (event.currentTarget is the <article>).
Then it bubbles up to #jobs-container, <section>, <main>, <body>, <html>, and finally document.
Unless a handler explicitly stops propagation, every ancestor listening for that event type gets a chance to react to it.
4. What is Event Delegation in JavaScript? Why is it useful?
Event delegation is a pattern built on top of event bubbling: instead of attaching separate event listeners to dozens of individual child buttons or list items, you attach one listener to their shared parent container and check event.target (often with event.target.closest(...)) to identify which child triggered the action.
It is useful for three main reasons:
Works with dynamically rendered elements: When cards are re-rendered, filtered, or deleted in Vanilla JavaScript, you do not have to re-bind listeners every time the DOM updates.
Lower memory usage: One listener on a parent container replaces dozens or hundreds of separate listeners on individual child nodes.
Cleaner code organization: Related actions (like interview, rejected, and delete inside a card list) can be routed from a single central handler.
5. What is the difference between preventDefault() and stopPropagation() methods?
Both methods are called on the Event object inside an event listener, but they control completely different things:
event.preventDefault() cancels the browser's built-in default behavior for that element—for example, stopping a <form> submission from reloading the page, stopping an <a> tag from navigating to its href, or blocking a right-click context menu. The event still bubbles up to parent elements normally.
event.stopPropagation() does not cancel the browser's default action (a link will still navigate unless preventDefault() is also called), but it stops the event from bubbling further up the DOM tree to parent or ancestor listeners.
