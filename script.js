// ===============================
// Resume Generator - Main Script
// ===============================

document.addEventListener('DOMContentLoaded', function () {
    // Elements
    const form = document.getElementById('resumeForm');
    const formSteps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const generateBtn = document.getElementById('generateBtn');
    const previewContent = document.getElementById('previewContent');
    const templateOptions = document.querySelectorAll('.template-option');
    const templateBadge = document.getElementById('templateBadge');

    let currentStep = 1;
    const totalSteps = 5;
    let selectedTemplate = 'moderno';

    // ===============================
    // Template Selection
    // ===============================
    templateOptions.forEach(option => {
        option.addEventListener('click', function () {
            templateOptions.forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            selectedTemplate = this.dataset.template;
            templateBadge.textContent = this.querySelector('.template-name').textContent;
            updatePreview();
        });
    });

    // ===============================
    // Step Navigation
    // ===============================
    function showStep(step) {
        formSteps.forEach(s => s.classList.remove('active'));
        progressSteps.forEach(s => {
            s.classList.remove('active');
            if (parseInt(s.dataset.step) < step) {
                s.classList.add('completed');
            } else {
                s.classList.remove('completed');
            }
        });

        document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
        document.querySelector(`.progress-step[data-step="${step}"]`).classList.add('active');

        prevBtn.style.display = step === 1 ? 'none' : 'block';
        nextBtn.style.display = step === totalSteps ? 'none' : 'block';
        generateBtn.style.display = step === totalSteps ? 'block' : 'none';
    }

    nextBtn.addEventListener('click', function () {
        if (currentStep < totalSteps) {
            currentStep++;
            showStep(currentStep);
            updatePreview();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    prevBtn.addEventListener('click', function () {
        if (currentStep > 1) {
            currentStep--;
            showStep(currentStep);
        }
    });

    progressSteps.forEach(step => {
        step.addEventListener('click', function () {
            const stepNum = parseInt(this.dataset.step);
            if (stepNum <= currentStep + 1) {
                currentStep = stepNum;
                showStep(currentStep);
                updatePreview();
            }
        });
    });

    // ===============================
    // Dynamic Field Addition
    // ===============================

    document.getElementById('addEducation').addEventListener('click', function () {
        const container = document.getElementById('educationContainer');
        const newItem = document.createElement('div');
        newItem.className = 'education-item';
        newItem.innerHTML = `
            <button type="button" class="btn-remove" onclick="this.parentElement.remove()">×</button>
            <div class="form-group">
                <label>Nível</label>
                <select name="eduLevel[]">
                    <option value="">Selecione...</option>
                    <option value="Ensino Médio">Ensino Médio</option>
                    <option value="Técnico">Técnico</option>
                    <option value="Tecnólogo">Tecnólogo</option>
                    <option value="Bacharelado">Bacharelado</option>
                    <option value="Licenciatura">Licenciatura</option>
                    <option value="Pós-Graduação">Pós-Graduação</option>
                    <option value="MBA">MBA</option>
                    <option value="Mestrado">Mestrado</option>
                    <option value="Doutorado">Doutorado</option>
                </select>
            </div>
            <div class="form-group">
                <label>Curso *</label>
                <input type="text" name="eduCourse[]" placeholder="Ex: Administração de Empresas" required>
            </div>
            <div class="form-group">
                <label>Instituição *</label>
                <input type="text" name="eduInstitution[]" placeholder="Ex: Universidade de São Paulo" required>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Início</label>
                    <input type="month" name="eduStart[]">
                </div>
                <div class="form-group">
                    <label>Conclusão</label>
                    <input type="month" name="eduEnd[]">
                    <label class="checkbox-label">
                        <input type="checkbox" name="eduCurrent[]"> Em andamento
                    </label>
                </div>
            </div>
        `;
        container.appendChild(newItem);
        addInputListeners(newItem);
    });

    document.getElementById('addExperience').addEventListener('click', function () {
        const container = document.getElementById('experienceContainer');
        const newItem = document.createElement('div');
        newItem.className = 'experience-item';
        newItem.innerHTML = `
            <button type="button" class="btn-remove" onclick="this.parentElement.remove()">×</button>
            <div class="form-group">
                <label>Cargo *</label>
                <input type="text" name="expPosition[]" placeholder="Ex: Analista de Marketing" required>
            </div>
            <div class="form-group">
                <label>Empresa *</label>
                <input type="text" name="expCompany[]" placeholder="Ex: Empresa XYZ Ltda" required>
            </div>
            <div class="form-group">
                <label>Localização</label>
                <input type="text" name="expLocation[]" placeholder="Ex: São Paulo, SP">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Início</label>
                    <input type="month" name="expStart[]">
                </div>
                <div class="form-group">
                    <label>Término</label>
                    <input type="month" name="expEnd[]">
                    <label class="checkbox-label">
                        <input type="checkbox" name="expCurrent[]"> Atual
                    </label>
                </div>
            </div>
            <div class="form-group">
                <label>Descrição das Atividades</label>
                <textarea name="expDescription[]" rows="3" placeholder="Descreva suas principais atividades..."></textarea>
            </div>
        `;
        container.appendChild(newItem);
        addInputListeners(newItem);
    });

    document.getElementById('addLanguage').addEventListener('click', function () {
        const container = document.getElementById('languagesContainer');
        const newItem = document.createElement('div');
        newItem.className = 'language-item';
        newItem.innerHTML = `
            <button type="button" class="btn-remove" onclick="this.parentElement.remove()">×</button>
            <div class="form-row">
                <div class="form-group">
                    <label>Idioma</label>
                    <input type="text" name="language[]" placeholder="Ex: Inglês">
                </div>
                <div class="form-group">
                    <label>Nível</label>
                    <select name="languageLevel[]">
                        <option value="">Selecione...</option>
                        <option value="Básico">Básico</option>
                        <option value="Intermediário">Intermediário</option>
                        <option value="Avançado">Avançado</option>
                        <option value="Fluente">Fluente</option>
                        <option value="Nativo">Nativo</option>
                    </select>
                </div>
            </div>
        `;
        container.appendChild(newItem);
        addInputListeners(newItem);
    });

    // ===============================
    // Get Form Data
    // ===============================
    function getFormData() {
        const data = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            linkedin: document.getElementById('linkedin').value,
            portfolio: document.getElementById('portfolio').value,
            nationality: document.getElementById('nationality').value,
            birthDate: document.getElementById('birthDate').value,
            maritalStatus: document.getElementById('maritalStatus').value,
            objective: document.getElementById('objective').value,
            summary: document.getElementById('summary').value,
            skills: document.getElementById('skills').value,
            softSkills: document.getElementById('softSkills').value,
            courses: document.getElementById('courses').value,
            careerInterests: document.getElementById('careerInterests').value,
            lifeInterests: document.getElementById('lifeInterests').value,
            profileDescription: document.getElementById('profileDescription').value,
            values: document.getElementById('values').value,
            additionalInfo: document.getElementById('additionalInfo').value,
            education: [],
            experience: [],
            languages: [],
            profileTraits: []
        };

        // Get profile traits
        document.querySelectorAll('[name="profileTraits[]"]:checked').forEach(cb => {
            data.profileTraits.push(cb.value);
        });

        // Get education
        const eduLevels = document.querySelectorAll('[name="eduLevel[]"]');
        const eduCourses = document.querySelectorAll('[name="eduCourse[]"]');
        const eduInstitutions = document.querySelectorAll('[name="eduInstitution[]"]');
        const eduStarts = document.querySelectorAll('[name="eduStart[]"]');
        const eduEnds = document.querySelectorAll('[name="eduEnd[]"]');
        const eduCurrents = document.querySelectorAll('[name="eduCurrent[]"]');

        eduCourses.forEach((course, i) => {
            if (course.value || eduInstitutions[i].value) {
                data.education.push({
                    level: eduLevels[i].value,
                    course: course.value,
                    institution: eduInstitutions[i].value,
                    start: formatDate(eduStarts[i].value),
                    end: eduCurrents[i].checked ? 'Em andamento' : formatDate(eduEnds[i].value)
                });
            }
        });

        // Get experience
        const expPositions = document.querySelectorAll('[name="expPosition[]"]');
        const expCompanies = document.querySelectorAll('[name="expCompany[]"]');
        const expLocations = document.querySelectorAll('[name="expLocation[]"]');
        const expStarts = document.querySelectorAll('[name="expStart[]"]');
        const expEnds = document.querySelectorAll('[name="expEnd[]"]');
        const expCurrents = document.querySelectorAll('[name="expCurrent[]"]');
        const expDescriptions = document.querySelectorAll('[name="expDescription[]"]');

        expPositions.forEach((position, i) => {
            if (position.value || expCompanies[i].value) {
                data.experience.push({
                    position: position.value,
                    company: expCompanies[i].value,
                    location: expLocations[i].value,
                    start: formatDate(expStarts[i].value),
                    end: expCurrents[i].checked ? 'Atual' : formatDate(expEnds[i].value),
                    description: expDescriptions[i].value
                });
            }
        });

        // Get languages
        const languages = document.querySelectorAll('[name="language[]"]');
        const levels = document.querySelectorAll('[name="languageLevel[]"]');

        languages.forEach((lang, i) => {
            if (lang.value && levels[i].value) {
                data.languages.push({
                    language: lang.value,
                    level: levels[i].value
                });
            }
        });

        return data;
    }

    function formatDate(dateStr) {
        if (!dateStr) return '';
        const [year, month] = dateStr.split('-');
        const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
        return `${months[parseInt(month) - 1]}/${year}`;
    }

    // ===============================
    // Preview Templates
    // ===============================
    function updatePreview() {
        const data = getFormData();

        if (!data.fullName) {
            previewContent.innerHTML = `
                <div class="preview-placeholder">
                    <span class="preview-icon">👤</span>
                    <p>Preencha seus dados para visualizar a prévia do currículo</p>
                </div>
            `;
            return;
        }

        switch (selectedTemplate) {
            case 'moderno':
                previewContent.innerHTML = renderModerno(data);
                break;
            case 'europeu':
                previewContent.innerHTML = renderEuropeu(data);
                break;
            case 'latinoamericano':
                previewContent.innerHTML = renderLatino(data);
                break;
            case 'minimalista':
                previewContent.innerHTML = renderMinimalista(data);
                break;
        }
    }

    function renderModerno(data) {
        let html = `
            <div class="resume-preview">
                <div class="resume-header">
                    <h1 class="resume-name">${data.fullName}</h1>
                    ${data.education[0] ? `<p class="resume-institution">🎓 ${data.education[0].institution}</p>` : ''}
                    <div class="resume-contact">
                        ${data.phone ? `<span>📱 ${data.phone}</span>` : ''}
                        ${data.email ? `<span>📧 ${data.email}</span>` : ''}
                    </div>
                    ${data.address ? `<div class="resume-contact"><span>📍 ${data.address}</span></div>` : ''}
                </div>
        `;

        if (data.careerInterests || data.lifeInterests) {
            html += `<div class="resume-section"><h2 class="resume-section-title">Interesses</h2>`;
            if (data.careerInterests) {
                html += `<p><strong>Carreira:</strong></p><div class="resume-interests">
                    ${data.careerInterests.split(',').map(i => `<span class="resume-interest-tag">${i.trim()}</span>`).join('')}
                </div>`;
            }
            if (data.lifeInterests) {
                html += `<p style="margin-top:8px"><strong>Vida:</strong></p><div class="resume-interests">
                    ${data.lifeInterests.split(',').map(i => `<span class="resume-interest-tag">${i.trim()}</span>`).join('')}
                </div>`;
            }
            html += `</div>`;
        }

        if (data.profileTraits.length > 0 || data.profileDescription) {
            html += `<div class="resume-section"><h2 class="resume-section-title">Perfil Comportamental</h2>`;
            if (data.profileDescription) {
                html += `<p>${data.profileDescription}</p>`;
            }
            data.profileTraits.forEach(trait => {
                html += `<div class="resume-profile-trait"><strong>${trait}:</strong> <span>Característica identificada</span></div>`;
            });
            html += `</div>`;
        }

        if (data.values) {
            html += `<div class="resume-section"><h2 class="resume-section-title">Valores</h2>
                <div class="resume-skills">${data.values.split(',').map(v => `<span class="resume-skill-tag">${v.trim()}</span>`).join('')}</div>
            </div>`;
        }

        if (data.objective) {
            html += `<div class="resume-section"><h2 class="resume-section-title">Objetivo</h2><p>${data.objective}</p></div>`;
        }

        if (data.experience.length > 0) {
            html += `<div class="resume-section"><h2 class="resume-section-title">Experiência</h2>
                ${data.experience.map(exp => `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div><div class="resume-item-title">${exp.position}</div>
                            <div class="resume-item-subtitle">${exp.company}</div></div>
                            <div class="resume-item-date">${exp.start} - ${exp.end}</div>
                        </div>
                        ${exp.description ? `<p class="resume-item-description">${exp.description}</p>` : ''}
                    </div>
                `).join('')}
            </div>`;
        }

        if (data.education.length > 0) {
            html += `<div class="resume-section"><h2 class="resume-section-title">Formação</h2>
                ${data.education.map(edu => `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <div><div class="resume-item-title">${edu.level ? edu.level + ' em ' : ''}${edu.course}</div>
                            <div class="resume-item-subtitle">${edu.institution}</div></div>
                            <div class="resume-item-date">${edu.start} - ${edu.end}</div>
                        </div>
                    </div>
                `).join('')}
            </div>`;
        }

        html += `</div>`;
        return html;
    }

    function renderEuropeu(data) {
        return `
            <div class="resume-europeu">
                <div class="europeu-sidebar">
                    <h1>${data.fullName}</h1>
                    ${data.phone ? `<div class="contact-item">📱 ${data.phone}</div>` : ''}
                    ${data.email ? `<div class="contact-item">📧 ${data.email}</div>` : ''}
                    ${data.address ? `<div class="contact-item">📍 ${data.address}</div>` : ''}
                    ${data.nationality ? `<h3>Nacionalidade</h3><p style="font-size:0.7rem">${data.nationality}</p>` : ''}
                    ${data.languages.length > 0 ? `<h3>Idiomas</h3>${data.languages.map(l => `<p style="font-size:0.7rem">${l.language}: ${l.level}</p>`).join('')}` : ''}
                    ${data.skills ? `<h3>Competências</h3><p style="font-size:0.7rem">${data.skills}</p>` : ''}
                </div>
                <div class="europeu-main">
                    ${data.objective ? `<h2>Objetivo Profissional</h2><p style="font-size:0.75rem;margin-bottom:16px">${data.objective}</p>` : ''}
                    ${data.experience.length > 0 ? `<h2>Experiência Profissional</h2>${data.experience.map(exp => `
                        <div class="item"><div class="item-title">${exp.position}</div>
                        <div class="item-subtitle">${exp.company}</div>
                        <div class="item-date">${exp.start} - ${exp.end}</div></div>
                    `).join('')}` : ''}
                    ${data.education.length > 0 ? `<h2>Formação Acadêmica</h2>${data.education.map(edu => `
                        <div class="item"><div class="item-title">${edu.course}</div>
                        <div class="item-subtitle">${edu.institution}</div>
                        <div class="item-date">${edu.start} - ${edu.end}</div></div>
                    `).join('')}` : ''}
                </div>
            </div>
        `;
    }

    function renderLatino(data) {
        return `
            <div class="resume-latino">
                <div class="latino-header">
                    <h1>${data.fullName}</h1>
                    <div class="contact">${[data.email, data.phone, data.address].filter(Boolean).join(' • ')}</div>
                </div>
                ${data.objective ? `<div class="latino-section"><h2>OBJETIVO</h2><div class="latino-item">${data.objective}</div></div>` : ''}
                ${data.summary ? `<div class="latino-section"><h2>RESUMO PROFISSIONAL</h2><div class="latino-item">${data.summary}</div></div>` : ''}
                ${data.experience.length > 0 ? `<div class="latino-section"><h2>EXPERIÊNCIA PROFISSIONAL</h2>${data.experience.map(exp => `
                    <div class="latino-item"><div class="latino-item-title">${exp.position}</div>
                    <div class="latino-item-meta">${exp.company} | ${exp.start} - ${exp.end}</div>
                    ${exp.description ? `<p style="font-size:0.75rem;margin-top:4px">${exp.description}</p>` : ''}</div>
                `).join('')}</div>` : ''}
                ${data.education.length > 0 ? `<div class="latino-section"><h2>FORMAÇÃO ACADÊMICA</h2>${data.education.map(edu => `
                    <div class="latino-item"><div class="latino-item-title">${edu.course}</div>
                    <div class="latino-item-meta">${edu.institution} | ${edu.start} - ${edu.end}</div></div>
                `).join('')}</div>` : ''}
                ${data.skills ? `<div class="latino-section"><h2>HABILIDADES</h2><div class="latino-item">${data.skills}</div></div>` : ''}
                ${data.languages.length > 0 ? `<div class="latino-section"><h2>IDIOMAS</h2><div class="latino-item">${data.languages.map(l => `${l.language} (${l.level})`).join(' • ')}</div></div>` : ''}
            </div>
        `;
    }

    function renderMinimalista(data) {
        return `
            <div class="resume-minimalista">
                <div class="minimalista-header">
                    <h1>${data.fullName}</h1>
                    <div class="contact">${[data.email, data.phone].filter(Boolean).join(' • ')}</div>
                </div>
                ${data.objective ? `<div class="minimalista-section"><h2>Objetivo</h2><p style="text-align:center;font-size:0.8rem">${data.objective}</p></div>` : ''}
                ${data.experience.length > 0 ? `<div class="minimalista-section"><h2>Experiência</h2>${data.experience.map(exp => `
                    <div class="minimalista-item"><div class="minimalista-item-header">
                        <span class="minimalista-item-title">${exp.position}</span>
                        <span class="minimalista-item-date">${exp.start} - ${exp.end}</span>
                    </div><div class="minimalista-item-subtitle">${exp.company}</div></div>
                `).join('')}</div>` : ''}
                ${data.education.length > 0 ? `<div class="minimalista-section"><h2>Formação</h2>${data.education.map(edu => `
                    <div class="minimalista-item"><div class="minimalista-item-header">
                        <span class="minimalista-item-title">${edu.course}</span>
                        <span class="minimalista-item-date">${edu.end}</span>
                    </div><div class="minimalista-item-subtitle">${edu.institution}</div></div>
                `).join('')}</div>` : ''}
                ${data.skills || data.languages.length > 0 ? `<div class="minimalista-section"><h2>Habilidades</h2>
                    <p style="font-size:0.75rem">${data.skills || ''}${data.skills && data.languages.length > 0 ? ' • ' : ''}${data.languages.map(l => l.language).join(', ')}</p>
                </div>` : ''}
            </div>
        `;
    }

    function addInputListeners(container = document) {
        const inputs = container.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('input', updatePreview);
            input.addEventListener('change', updatePreview);
        });
    }

    addInputListeners();

    // ===============================
    // PDF Generation
    // ===============================
    generateBtn.addEventListener('click', generatePDF);

    function generatePDF() {
        const data = getFormData();

        if (!data.fullName || !data.email || !data.phone) {
            alert('Por favor, preencha os campos obrigatórios: Nome, E-mail e Telefone.');
            return;
        }

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const margin = 20;
        const contentWidth = pageWidth - (margin * 2);
        let yPos = margin;

        const primaryColor = [37, 99, 235];
        const textColor = [30, 41, 59];
        const grayColor = [100, 116, 139];

        function addText(text, x, y, maxWidth, lineHeight = 5) {
            const lines = doc.splitTextToSize(text, maxWidth);
            doc.text(lines, x, y);
            return y + (lines.length * lineHeight);
        }

        function checkPageBreak(needed = 20) {
            if (yPos + needed > pageHeight - margin) {
                doc.addPage();
                yPos = margin;
                return true;
            }
            return false;
        }

        function addSection(title, content) {
            checkPageBreak(30);
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(11);
            doc.setTextColor(...primaryColor);
            doc.text(title.toUpperCase(), margin, yPos);
            yPos += 2;
            doc.setDrawColor(226, 232, 240);
            doc.setLineWidth(0.3);
            doc.line(margin, yPos, pageWidth - margin, yPos);
            yPos += 6;
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(10);
            doc.setTextColor(...textColor);
            if (typeof content === 'string') {
                yPos = addText(content, margin, yPos, contentWidth);
            } else if (typeof content === 'function') {
                content();
            }
            yPos += 8;
        }

        // Header
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(22);
        doc.setTextColor(...textColor);
        doc.text(data.fullName.toUpperCase(), pageWidth / 2, yPos, { align: 'center' });
        yPos += 10;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...grayColor);
        const contactParts = [data.email, data.phone, data.address].filter(Boolean);
        doc.text(contactParts.join('  |  '), pageWidth / 2, yPos, { align: 'center' });
        yPos += 8;

        doc.setDrawColor(...primaryColor);
        doc.setLineWidth(0.8);
        doc.line(margin, yPos, pageWidth - margin, yPos);
        yPos += 10;

        // Sections based on template
        if (selectedTemplate === 'moderno') {
            if (data.careerInterests) {
                addSection('Interesses de Carreira', data.careerInterests);
            }
            if (data.profileDescription) {
                addSection('Perfil Comportamental', data.profileDescription);
            }
            if (data.values) {
                addSection('Valores', data.values);
            }
        }

        if (data.objective) addSection('Objetivo', data.objective);
        if (data.summary) addSection('Resumo Profissional', data.summary);

        if (data.experience.length > 0) {
            addSection('Experiência Profissional', () => {
                data.experience.forEach((exp, i) => {
                    if (i > 0) { checkPageBreak(25); yPos += 4; }
                    doc.setFont('helvetica', 'bold');
                    doc.setFontSize(10);
                    doc.setTextColor(...textColor);
                    doc.text(exp.position, margin, yPos);
                    doc.setFont('helvetica', 'normal');
                    doc.setFontSize(9);
                    doc.setTextColor(...grayColor);
                    doc.text(`${exp.start} - ${exp.end}`, pageWidth - margin, yPos, { align: 'right' });
                    yPos += 5;
                    doc.text(exp.company, margin, yPos);
                    yPos += 5;
                    if (exp.description) {
                        doc.setTextColor(...textColor);
                        yPos = addText(exp.description, margin, yPos, contentWidth);
                    }
                });
            });
        }

        if (data.education.length > 0) {
            addSection('Formação Acadêmica', () => {
                data.education.forEach((edu, i) => {
                    if (i > 0) { checkPageBreak(15); yPos += 3; }
                    doc.setFont('helvetica', 'bold');
                    doc.setFontSize(10);
                    doc.setTextColor(...textColor);
                    doc.text(edu.course, margin, yPos);
                    doc.setFont('helvetica', 'normal');
                    doc.setFontSize(9);
                    doc.setTextColor(...grayColor);
                    doc.text(`${edu.start} - ${edu.end}`, pageWidth - margin, yPos, { align: 'right' });
                    yPos += 5;
                    doc.text(edu.institution, margin, yPos);
                    yPos += 3;
                });
            });
        }

        if (data.skills || data.softSkills) {
            addSection('Habilidades', () => {
                if (data.skills) {
                    doc.setFont('helvetica', 'bold');
                    doc.setFontSize(9);
                    doc.text('Técnicas: ', margin, yPos);
                    doc.setFont('helvetica', 'normal');
                    yPos = addText(data.skills, margin + 18, yPos, contentWidth - 18);
                    yPos += 2;
                }
                if (data.softSkills) {
                    checkPageBreak(10);
                    doc.setFont('helvetica', 'bold');
                    doc.text('Comportamentais: ', margin, yPos);
                    doc.setFont('helvetica', 'normal');
                    yPos = addText(data.softSkills, margin + 32, yPos, contentWidth - 32);
                }
            });
        }

        if (data.languages.length > 0) {
            addSection('Idiomas', () => {
                doc.text(data.languages.map(l => `${l.language} (${l.level})`).join('  •  '), margin, yPos);
                yPos += 5;
            });
        }

        if (data.courses) addSection('Cursos e Certificações', data.courses);
        if (data.additionalInfo) addSection('Informações Adicionais', data.additionalInfo);

        const fileName = `curriculo_${data.fullName.toLowerCase().replace(/\s+/g, '_')}_${selectedTemplate}.pdf`;
        doc.save(fileName);
    }

    updatePreview();
});
