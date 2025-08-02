<script>
        // This variable will hold the interval ID to stop the animation
        let moveInterval;

        // Start button function: Enable Start and Disable Stop button
        function startMoving() {
            // Disable Start Button and Enable Stop Button
            document.getElementById("startBtn").disabled = true;
            document.getElementById("stopBtn").disabled = false;
            
            // Start moving the meme
            moveMeme();
        }

        // Stop button function: Enable Stop and Disable Start button
        function stopMoving() {
            // Disable Stop Button and Enable Start Button
            document.getElementById("stopBtn").disabled = true;
            document.getElementById("startBtn").disabled = false;
            
            // Stop moving the meme
            clearInterval(moveInterval);
        }

        // Function to move the meme image
        function moveMeme() {
            let meme = document.getElementById("memeImage");
            let x = 0; // Initial X position
            let y = 0; // Initial Y position

            // Move meme every 50ms
            moveInterval = setInterval(function() {
                // Increment X and Y positions
                x += 5;
                y += 5;

                // Set the new position of the meme image
                meme.style.left = x + 'px';
                meme.style.top = y + 'px';

                // If meme reaches the right or bottom edge, reset position
                if (x > window.innerWidth - meme.width || y > window.innerHeight - meme.height) {
                    x = 0;
                    y = 0;
                }
            }, 50); // 50ms interval
        }

    </script>