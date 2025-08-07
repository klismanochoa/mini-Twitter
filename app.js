document.addEventListener('DOMContentLoaded', function() {
            const tweetForm = document.getElementById('tweet-form');
            const tweetText = document.getElementById('tweet-text');
            const tweetsList = document.getElementById('tweets-list');
            
            cargarTuits();
            
            tweetForm.addEventListener('submit', function(e) {
                e.preventDefault();
                publicarTuit();
            });
            
            const ejemploDelete = document.querySelector('#tweets-list .delete');
            if(ejemploDelete) {
                ejemploDelete.addEventListener('click', function() {
                    this.closest('.tweet').remove();
                });
            }
            
            function publicarTuit() {
                const texto = tweetText.value.trim();
                
                if (texto === '') {
                    alert('Por favor escribe algo antes de publicar.');
                    return;
                }
 const tweet = {
                    id: Date.now(),
                    texto: texto,
                    fecha: new Date().toLocaleString()
                };
                
                agregarTweetALista(tweet);
                guardarTuit(tweet);
                tweetText.value = '';
            }
            
            function agregarTweetALista(tweet) {
                const tweetElement = document.createElement('div');
                tweetElement.className = 'tweet';
                tweetElement.innerHTML = `
                    <div>
                        <p>${tweet.texto}</p>
                        <small>${tweet.fecha}</small>
                    </div>
                    <button class="delete" data-id="${tweet.id}">Eliminar</button>
                `;
                
                tweetsList.appendChild(tweetElement);
                
                tweetElement.querySelector('.delete').addEventListener('click', function() {
                    eliminarTuit(tweet.id);
                    tweetElement.remove();
                });
            }
            
            function guardarTuit(tweet) {
                let tuits = JSON.parse(localStorage.getItem('tuits')) || [];
                tuits.push(tweet);
                localStorage.setItem('tuits', JSON.stringify(tuits));
            }
            
            function cargarTuits() {
                const tuits = JSON.parse(localStorage.getItem('tuits')) || [];
                if(tuits.length > 0) {
                    document.querySelector('#tweets-list .tweet')?.remove();
                }
                tuits.forEach(tuit => agregarTweetALista(tuit));
            }
            
            function eliminarTuit(id) {
                let tuits = JSON.parse(localStorage.getItem('tuits')) || [];
                tuits = tuits.filter(tuit => tuit.id !== id);
                localStorage.setItem('tuits', JSON.stringify(tuits));
        }});

