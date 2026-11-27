$(function () {
  var postNumber = 5;

  function createPost(title, text, featured) {
    var $post = $("<li>", { class: "post" + (featured ? " highlight" : "") });
    $post.append($("<h2>").text(title), $("<p>").text(text));
    var $actions = $("<div>", { class: "post-actions" });
    $actions.append($("<button>", { class: "tag-before secondary", type: "button", text: "Tag before" }));
    $actions.append($("<button>", { class: "tag-after secondary", type: "button", text: "Tag after" }));
    return $post.append($actions);
  }

  $("#add-post").on("click", function () {
    postNumber += 1;
    $("#post-list").append(createPost("New Post " + postNumber, "Draft content ready for editing.", false));
  });

  $("#prepend-post").on("click", function () {
    $("#post-list").prepend(createPost("Featured: Editor's Pick", "A featured post appears first in the list.", true));
  });

  $("#remove-last").on("click", function () {
    $("#post-list").children(".post").last().remove();
  });

  $("#post-list").on("click", ".tag-before, .tag-after", function () {
    var tagText = $("#tag-input").val().trim();
    if (!tagText) {
      $("#tag-input").trigger("focus");
      return;
    }
    var $tag = $("<li>", { class: "tag", text: tagText });
    if ($(this).hasClass("tag-before")) $(this).closest(".post").before($tag);
    else $(this).closest(".post").after($tag);
  });

  $("#highlight-keyword").on("click", function () {
    var keyword = $("#keyword-input").val().trim().toLowerCase();
    $(".post").each(function () {
      var matches = keyword && $(this).text().toLowerCase().indexOf(keyword) !== -1;
      $(this).toggleClass("keyword-match", Boolean(matches));
    });
  });
});
