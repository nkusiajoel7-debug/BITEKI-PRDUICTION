
        document.addEventListener('DOMContentLoaded', function() {
            const uploadArea = document.getElementById('uploadArea');
            const fileInput = document.getElementById('fileInput');
            const fileInfo = document.getElementById('fileInfo');
            const sendButton = document.getElementById('sendButton');
            const successMessage = document.getElementById('successMessage');
            const errorMessage = document.getElementById('errorMessage');
            
            let selectedFile = null;
            
            // Gestion du clic sur la zone de dépôt
            uploadArea.addEventListener('click', function() {
                fileInput.click();
            });
            
            // Gestion du glisser-déposer
            ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
                uploadArea.addEventListener(eventName, preventDefaults, false);
            });
            
            function preventDefaults(e) {
                e.preventDefault();
                e.stopPropagation();
            }
            
            ['dragenter', 'dragover'].forEach(eventName => {
                uploadArea.addEventListener(eventName, highlight, false);
            });
            
            ['dragleave', 'drop'].forEach(eventName => {
                uploadArea.addEventListener(eventName, unhighlight, false);
            });
            
            function highlight() {
                uploadArea.classList.add('highlight');
            }
            
            function unhighlight() {
                uploadArea.classList.remove('highlight');
            }
            
            uploadArea.addEventListener('drop', handleDrop, false);
            
            function handleDrop(e) {
                const dt = e.dataTransfer;
                const files = dt.files;
                handleFiles(files);
            }
            
            // Gestion de la sélection de fichier
            fileInput.addEventListener('change', function() {
                handleFiles(this.files);
            });
            
            function handleFiles(files) {
                if (files.length > 0) {
                    const file = files[0];
                    
                    // Vérifier que c'est un PDF
                    if (file.type === 'application/pdf') {
                        selectedFile = file;
                        fileInfo.textContent = `Fichier sélectionné: ${file.name} (${formatFileSize(file.size)})`;
                        sendButton.disabled = false;
                        successMessage.style.display = 'block';
                        errorMessage.style.display = 'none';
                    } else {
                        selectedFile = null;
                        fileInfo.textContent = 'Veuillez sélectionner un fichier PDF valide';
                        sendButton.disabled = true;
                        successMessage.style.display = 'none';
                        errorMessage.style.display = 'block';
                    }
                }
            }
            
            // Formatage de la taille du fichier
            function formatFileSize(bytes) {
                if (bytes === 0) return '0 Bytes';
                const k = 1024;
                const sizes = ['Bytes', 'KB', 'MB', 'GB'];
                const i = Math.floor(Math.log(bytes) / Math.log(k));
                return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
            }
            
            // Gestion de l'envoi vers WhatsApp
            sendButton.addEventListener('click', function() {
                if (selectedFile) {
                    // Créer un objet URL pour le fichier
                    const fileUrl = URL.createObjectURL(selectedFile);
                    
                    // Numéro WhatsApp (format international sans espaces)
                    const phoneNumber = "243820160466";
                    
                    // Message par défaut
                    const defaultMessage = "Bonjour, je vous envoie ce fichier PDF.";
                    
                    // Créer le lien WhatsApp
                    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(defaultMessage)}`;
                    
                    // Ouvrir WhatsApp dans un nouvel onglet
                    window.open(whatsappUrl, '_blank');
                    
                    // Note: WhatsApp Web ne permet pas d'envoyer des fichiers directement via l'URL
                    // L'utilisateur devra donc attacher le fichier manuellement dans l'interface WhatsApp
                    alert("Veuillez attacher manuellement le fichier PDF dans WhatsApp avant d'envoyer le message.");
                }
            });
        });