// JavaScript Document
// Focus map carousel
window.onload = function () {

  // Top focus map switch
  function hotChange() {
    var current_index = 0;
    var timer = window.setInterval(autoChange, 3000);
    var button_li = document.getElementById("button").getElementsByTagName("li");
    var pic_li = document.getElementById("banner_pic").getElementsByTagName("li");

    for (var i = 0; i < button_li.length; i++) {
      button_li[i].onmouseover = function () {
        if (timer) {
          clearInterval(timer);
        }
        for (var j = 0; j < pic_li.length; j++) {
          if (button_li[j] == this) {
            current_index = j;
            button_li[j].className = "current";
            pic_li[j].className = "current";
          } else {
            pic_li[j].className = "pic";
            button_li[j].className = "but";
          }
        }
      };

      button_li[i].onmouseout = function () {
        timer = setInterval(autoChange, 3000);
      };
    }

    function autoChange() {
      ++current_index;
      if (current_index == button_li.length) {
        current_index = 0;
      }
      for (var i = 0; i < button_li.length; i++) {
        if (i == current_index) {
          button_li[i].className = "current";
          pic_li[i].className = "current";
        } else {
          button_li[i].className = "but";
          pic_li[i].className = "pic";
        }
      }
    }
  }
  hotChange();

  // Display
  function school() {
    // Define scrolling speed
    var speed = 50;
    // Get <div id="imgbox"> element
    var imgbox = document.getElementById("imgbox");
    // Copy a <span> for seamless scrolling
    imgbox.innerHTML += imgbox.innerHTML;
    // Get two <span> elements
    var span = imgbox.getElementsByTagName("span");
    // Activate the timer and call the scrolling function
    var timer1 = window.setInterval(marquee, speed);

    // Pause scrolling when the mouse is moved in, resume scrolling when the mouse is moved out
    imgbox.onmouseover = function () {
      clearInterval(timer1);
    };
    imgbox.onmouseout = function () {
      timer1 = setInterval(marquee, speed);
    };

    // Rolling function
    function marquee() {
      // When the first <span> is completely rolled out
      if (imgbox.scrollLeft > span[0].offsetWidth) {
        // Return the rolled up content to 0
        imgbox.scrollLeft = 0;
      } else {
        // Otherwise, scroll left
        ++imgbox.scrollLeft;
      }
    }
  }
  school();

  // Table switch
  function tableChange() {
    // Get all <li> elements in #SwitchNav
    var lis = document.getElementById("SwitchNav").getElementsByTagName("li");
    // Get all <span> elements in #SwitchBigPic
    var spans = document.getElementById("SwitchBigPic").getElementsByTagName("span");
    // Save the index of the current focal element
    var current_index = 0;
    // Start timer
    var timer = setInterval(autoChange, 3000);

    // Traverse lis and add events for each <li> element
    for (var i = 0; i < lis.length; i++) {
      // <li> Mouse Move in Event
      lis[i].onmouseover = function () {
        // Clear the timer when it exists
        if (timer) {
          clearInterval(timer);
        }
        // Traverse lis
        for (var i = 0; i < lis.length; i++) {
          // Set the style of the current focus element
          if (lis[i] == this) {
            spans[i].className = "sp";
            // Save the current index and continue switching when restoring automatic switching
            current_index = i;
          } else {
            // Set the style of non current focus elements
            spans[i].className = "";
          }
        }
      };

      // <li> Mouse removal event
      lis[i].onmouseout = function () {
        // Start the timer, restore the image and switch automatically
        timer = setInterval(autoChange, 3000);
      };
    }

    // Timer cycle function for automatic image switching
    function autoChange() {
      // Self increasing index
      ++current_index;
      // When the index auto increment reaches its upper limit, the index returns to 0
      if (current_index == lis.length) {
        current_index = 0;
      }
      // Traverse lis and unfocus all elements in the style
      for (var i = 0; i < lis.length; i++) {
        spans[i].className = "";
      }
      // Add a focus style to the current index element
      spans[current_index].className = "sp";
    }
  }
  tableChange();

};
