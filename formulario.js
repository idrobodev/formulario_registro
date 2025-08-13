        // Mostrar/ocultar campo de cantidad de hijos según selección
        document.getElementById('hijos').addEventListener('change', function() {
            const hijosContainer = document.getElementById('cantidadHijosContainer');
            if (this.value === 'si') {
                hijosContainer.style.display = 'block';
                document.getElementById('cantidadHijos').setAttribute('required', 'required');
            } else {
                hijosContainer.style.display = 'none';
                document.getElementById('cantidadHijos').removeAttribute('required');
            }
        });

        // Progress bar functionality
        const progressBar = document.getElementById('progressBar');
        const sections = [
            document.getElementById('personalDataSection'),
            document.getElementById('institutionalDataSection'),
            document.getElementById('guardianDataSection')
        ];

        // Check if a section is complete
        function isSectionComplete(section) {
            const inputs = section.querySelectorAll('input[required], select[required], textarea[required]');
            for (const input of inputs) {
                if (!input.value) {
                    return false;
                }
            }
            return true;
        }

        // Update progress bar
        function updateProgressBar() {
            let completedSections = 0;
            for (const section of sections) {
                if (isSectionComplete(section)) {
                    completedSections++;
                }
            }
            
            const progressPercentage = (completedSections / sections.length) * 100;
            progressBar.style.width = `${progressPercentage}%`;
        }

        // Add event listeners to all required inputs
        document.querySelectorAll('input[required], select[required], textarea[required]').forEach(input => {
            input.addEventListener('input', updateProgressBar);
            input.addEventListener('change', updateProgressBar);
        });

        // Initial check
        updateProgressBar();
