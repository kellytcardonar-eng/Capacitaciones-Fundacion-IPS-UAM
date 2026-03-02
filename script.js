const mockCourses = [
    {
        id: 1,
        title: "Módulo 1: Participación Social en Salud (PPSS)",
        duration: "2 Horas",
        content: `
            <div class="policy-container">
                <!-- SECCIÓN: DEFINICIÓN -->
                <div class="policy-header-card">
                    <p class="policy-description">
                        <strong>La Política de Participación Social en Salud (PPSS)</strong> es una estrategia del sistema de salud en Colombia que busca garantizar que las personas, comunidades y usuarios participen activamente en las decisiones relacionadas con su salud y en el funcionamiento de los servicios.
                    </p>
                </div>

                <!-- SECCIÓN: OBJETIVOS -->
                <h3 class="policy-section-title">🎯 ¿Para qué sirve?</h3>
                <div class="info-cards-grid">
                    <div class="info-card">
                        <div class="info-card-icon">🗣️</div>
                        <div class="info-card-content">
                            <h4>Escucha Activa</h4>
                            <p>Promueve que los usuarios sean escuchados en sus necesidades y propuestas.</p>
                        </div>
                    </div>
                    <div class="info-card">
                        <div class="info-card-icon">✨</div>
                        <div class="info-card-content">
                            <h4>Calidad de Servicios</h4>
                            <p>Mejora sustancialmente la calidad de los servicios de salud prestados.</p>
                        </div>
                    </div>
                    <div class="info-card">
                        <div class="info-card-icon">🔍</div>
                        <div class="info-card-content">
                            <h4>Transparencia</h4>
                            <p>Fortalece la transparencia institucional en todos los niveles del sistema.</p>
                        </div>
                    </div>
                    <div class="info-card">
                        <div class="info-card-icon">🛡️</div>
                        <div class="info-card-content">
                            <h4>Control Social</h4>
                            <p>Permite el control social efectivo sobre las IPS y EPS.</p>
                        </div>
                    </div>
                    <div class="info-card">
                        <div class="info-card-icon">🤝</div>
                        <div class="info-card-content">
                            <h4>Corresponsabilidad</h4>
                            <p>Fomenta la corresponsabilidad compartida en el cuidado de la salud.</p>
                        </div>
                    </div>
                </div>

                <!-- SECCIÓN: PARTICIPANTES -->
                <h3 class="policy-section-title">👥 ¿Quiénes participan?</h3>
                <div class="participant-list">
                    <div class="participant-chip"><span>👤</span> Usuarios y pacientes</div>
                    <div class="participant-chip"><span>🏠</span> Familias y cuidadores</div>
                    <div class="participant-chip"><span>🌐</span> Comunidad en general</div>
                    <div class="participant-chip"><span>🩺</span> Talento humano en salud</div>
                    <div class="participant-chip"><span>🏢</span> Instituciones (IPS, EPS, entes)</div>
                </div>

                <!-- SECCIÓN: EJES ESTRATÉGICOS -->
                <h3 class="policy-section-title">🚀 Ejes Estratégicos Principales</h3>
                <div class="axes-container">
                    <div class="strategy-axis-card">
                        <div class="axis-icon">🏛️</div>
                        <div class="axis-content">
                            <h4>Fortalecimiento Institucional</h4>
                            <p>Capacitación a entidades y aseguramiento de recursos (técnicos, humanos y financieros) para garantizar la participación ciudadana.</p>
                        </div>
                    </div>
                    <div class="strategy-axis-card">
                        <div class="axis-icon">📢</div>
                        <div class="axis-content">
                            <h4>Empoderamiento Ciudadano</h4>
                            <p>Fomento de capacidades en la comunidad y organizaciones sociales para intervenir, incidir y decidir en las políticas de salud.</p>
                        </div>
                    </div>
                    <div class="strategy-axis-card">
                        <div class="axis-icon">🌱</div>
                        <div class="axis-content">
                            <h4>Cultura de la Salud</h4>
                            <p>Promoción de la salud como construcción social, impulsando el autocuidado y el cuidado colectivo.</p>
                        </div>
                    </div>
                    <div class="strategy-axis-card">
                        <div class="axis-icon">⚖️</div>
                        <div class="axis-content">
                            <h4>Control Social</h4>
                            <p>Fortalecimiento de la veeduría ciudadana y el monitoreo constante a los servicios de salud.</p>
                        </div>
                    </div>
                    <div class="strategy-axis-card">
                        <div class="axis-icon">📝</div>
                        <div class="axis-content">
                            <h4>Gestión con Participación</h4>
                            <p>Apropiación de instrumentos de gestión por parte de la ciudadanía para definir, implementar y evaluar políticas.</p>
                        </div>
                    </div>
                </div>

                <!-- SECCIÓN: MECANISMOS -->
                <h3 class="policy-section-title">🛠️ Principales Mecanismos de Participación</h3>
                <div class="mechanism-grid">
                    <div class="mechanism-card">
                        <div class="mechanism-tag">Derecho al Usuario</div>
                        <h4>Asociación de Usuarios</h4>
                        <p>Agrupaciones de afiliados (EPS o IPS) que defienden sus derechos y proponen mejoras tangibles en el servicio.</p>
                    </div>
                    <div class="mechanism-card">
                        <div class="mechanism-tag">Planeación</div>
                        <h4>COPACO</h4>
                        <p>Comités de Participación Comunitaria donde la comunidad interviene en la planeación y seguimiento de salud pública.</p>
                    </div>
                    <div class="mechanism-card">
                        <div class="mechanism-tag">Vigilancia</div>
                        <h4>Veedurías Ciudadanas</h4>
                        <p>Ciudadanos que vigilan la gestión pública, financiera y la prestación de servicios de salud.</p>
                    </div>
                    <div class="mechanism-card">
                        <div class="mechanism-tag">Ética y Respeto</div>
                        <h4>Ética Hospitalaria</h4>
                        <p>Comité que analiza dilemas éticos en la atención médica y protege estrictamente los derechos del paciente.</p>
                    </div>
                    <div class="mechanism-card">
                        <div class="mechanism-tag">Atención Directa</div>
                        <h4>SIAU / SAC</h4>
                        <p>Sistemas de Atención al Usuario para gestionar quejas, reclamos y sugerencias sobre la calidad del servicio.</p>
                    </div>
                </div>
                <!-- SECCIÓN: NORMAS -->
                <h3 class="policy-section-title">📜 Principales Normas de la PPSS</h3>
                <div class="norm-container">
                    <div class="norm-item">
                        <div class="norm-badge">Resolución 2063 de 2017</div>
                        <h4>Adopción de la PPSS</h4>
                        <p>Define los lineamientos y rutas de acción en 5 ejes y 33 líneas de trabajo específicas para fortalecer la participación.</p>
                    </div>
                    <div class="norm-item">
                        <div class="norm-badge">Ley Estatutaria 1751 de 2015</div>
                        <h4>Salud como Derecho Fundamental</h4>
                        <p>Faculta a los ciudadanos para intervenir en la formulación, implementación, evaluación y veeduría de las políticas de salud.</p>
                    </div>
                    <div class="norm-item">
                        <div class="norm-badge">Ley 1438 de 2011</div>
                        <h4>Mejora en la Gestión</h4>
                        <p>Artículo 136: Ordena la definición de la política nacional para mejorar la participación en la gestión y el control social.</p>
                    </div>
                    <div class="norm-item">
                        <div class="norm-badge">Ley 1757 de 2015</div>
                        <h4>Disposiciones Generales</h4>
                        <p>Establece el marco normativo sobre la participación ciudadana en Colombia de manera integral.</p>
                    </div>
                    <div class="norm-item">
                        <div class="norm-badge">Decreto 780 de 2016</div>
                        <h4>Reglamentación Única</h4>
                        <p>Decreto único reglamentario que regula las modalidades de participación en la prestación de servicios de salud.</p>
                    </div>
                </div>
            </div>
        `,
        quiz: [
            { q: "¿Cuál es la ley que garantiza el derecho a la salud en Colombia?", options: ["Ley 100", "Ley 1751 de 2015", "Ley 23"], answer: 1 },
            { q: "¿Qué significa PPSS?", options: ["Plan Popular de Salud Social", "Participación Social en Salud", "Prevención y Promoción de Servicios"], answer: 1 }
        ],
        requiredScore: 100 // %
    },
    {
        id: 2,
        title: "Módulo 2: Derechos y Deberes del Paciente",
        duration: "1.5 Horas",
        content: `
            <h3>I. Derechos Fundamentales</h3>
            <p>Todo paciente tiene derecho a recibir un trato digno, a que se respete su privacidad y su autonomía en la toma de decisiones médicas.</p>
            <br>
            <h3>II. Deberes del Paciente</h3>
            <p>Así como existen derechos, la normatividad establece los deberes:</p>
            <ul>
                <li>Cuidar de su salud, la de su familia y su comunidad.</li>
                <li>Cumplir de manera responsable con el tratamiento integral.</li>
                <li>Actuar de buena fe frente al sistema de salud.</li>
            </ul>
        `,
        quiz: [
            { q: "Un paciente puede rechazar un tratamiento médico (salvo excepciones legales).", options: ["Verdadero", "Falso"], answer: 0 },
            { q: "¿Cuál de estos es un DEBER del paciente?", options: ["Trato Digno", "Cuidar de su propia salud", "Elegir al médico"], answer: 1 }
        ],
        requiredScore: 50
    },
    {
        id: 3,
        title: "Inducción Fundación IPS UAM",
        duration: "5 Horas Total",
        isParent: true,
        submodules: [
            {
                id: "sub-calidad",
                title: "Modelo de Atención",
                content: `
                    <div class="policy-container">

                        <!-- Reseña Histórica -->
                        <div class="policy-header-card" style="border-left: 6px solid #d4a017; background: linear-gradient(to right, #ffffff, #fffdf8);">
                            <h3 style="color: #d4a017; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">📜 Reseña Histórica</h3>
                            <p class="policy-description" style="font-size: 1rem;">
                                La <strong>FUNDACIÓN IPS</strong> nace en el año 2013 como una Fundación sin Ánimo de lucro cuyo único miembro fundador es la <strong>UAM</strong>. Se concibe como el principal centro de atención de pacientes para los programas de Odontología y Fisioterapia, bajo la modalidad de atención de pacientes a través de convenios y de atención a particulares. Así mismo se consolida como Centro de docencia servicio fortaleciendo así a través de alianzas el trabajo en prestación de servicios de salud a través de la academia.
                            </p>
                        </div>

                        <!-- Misión y Visión -->
                        <div class="info-cards-grid" style="margin-top: 30px;">
                            <div class="info-card" style="border-top: 4px solid #0d47a1; flex-direction: column;">
                                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                                    <div class="info-card-icon" style="background:#e3f2fd;">🚀</div>
                                    <h4 style="margin:0; color:#0d47a1;">Misión</h4>
                                </div>
                                <p style="font-size: 0.95rem; line-height: 1.6;">
                                    La Fundación IPS UAM presta servicios de nivel 1 y 2, es innovadora en la prestación de servicios de salud con estándares de calidad, comprometida con la salud individual y colectiva de la población del eje cafetero, en un marco de responsabilidad social; proporcionando los escenarios apropiados para la formación académica.
                                </p>
                            </div>
                            <div class="info-card" style="border-top: 4px solid #1976d2; flex-direction: column;">
                                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                                    <div class="info-card-icon" style="background:#e3f2fd;">👁️</div>
                                    <h4 style="margin:0; color:#1976d2;">Visión</h4>
                                </div>
                                <p style="font-size: 0.95rem; line-height: 1.6;">
                                    Ser una IPS competitiva, en un ambiente propicio para la formación académica y profesional de sus integrantes, certificada por su calidad en la prestación de salud y educación.
                                </p>
                            </div>
                        </div>

                        <!-- Valores Institucionales -->
                        <h3 class="policy-section-title">✨ Valores Institucionales</h3>
                        <div class="info-cards-grid" style="grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));">
                            <div class="info-card" style="height: 100%;">
                                <div class="info-card-icon">🔓</div>
                                <div class="info-card-content">
                                    <h4>Autonomía</h4>
                                    <p>Porque nuestro servicio es prestado por personas con capacidad de decidir y comprometerse; de darse a sí mismo la pauta de comportamiento y la dirección en el actuar; que tomen decisiones responsables y de calidad, fundamentadas en el conocimiento científico buscando el interés general y el bien común.</p>
                                </div>
                            </div>
                            <div class="info-card" style="height: 100%;">
                                <div class="info-card-icon">🤝</div>
                                <div class="info-card-content">
                                    <h4>Honestidad</h4>
                                    <p>Porque prestamos servicios de rectitud e idoneidad, ajustados a sus necesidades y expectativas para garantizarle las mejores condiciones de salud. Coherencia entre el actuar, el decidir y el pensar; conciencia de los propias posibilidades y limitaciones; transparencia en las relaciones consigo mismo, con los demás y con la institución.</p>
                                </div>
                            </div>
                            <div class="info-card" style="height: 100%;">
                                <div class="info-card-icon">⚖️</div>
                                <div class="info-card-content">
                                    <h4>Respeto</h4>
                                    <p>Porque reconocemos en el otro una persona digna con derechos y deberes. Nos comprometemos con la defensa y el aprecio de la diversidad, la equidad, la inclusión social, y la formación de individuos con altas competencias ciudadanas.</p>
                                </div>
                            </div>
                            <div class="info-card" style="height: 100%;">
                                <div class="info-card-icon">🧠</div>
                                <div class="info-card-content">
                                    <h4>Criticidad</h4>
                                    <p>Nos comprometemos a fomentar espacios de diálogos y discreción, que genere las mejores oportunidades para los pacientes dentro de un marco asertivo y soportado en la mejor evidencia.</p>
                                </div>
                            </div>
                            <div class="info-card" style="height: 100%;">
                                <div class="info-card-icon">🏆</div>
                                <div class="info-card-content">
                                    <h4>Excelencia</h4>
                                    <p>Porque la prestación de servicios con calidad científico-académica es el criterio que orienta la toma de decisiones para garantizar la satisfacción del usuario y la formación del recurso humano en salud.</p>
                                </div>
                            </div>
                            <div class="info-card" style="height: 100%;">
                                <div class="info-card-icon">🌍</div>
                                <div class="info-card-content">
                                    <h4>Solidaridad</h4>
                                    <p>Porque tenemos disposición permanente para compartir y construir con otros relaciones y prácticas que contribuyan a mejorar la calidad de vida.</p>
                                </div>
                            </div>
                        </div>

                        <!-- Organigrama Institucional -->
                        <h3 class="policy-section-title">📊 Organigrama Institucional</h3>
                        <div style="background: white; padding: 20px; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.08); text-align: center; margin-bottom: 40px; border: 1px solid #eee;">
                            <img src="organigrama.png" alt="Organigrama Fundación IPS UAM" style="max-width: 100%; height: auto; border-radius: 8px;">
                            <p style="font-size: 0.85rem; color: #666; margin-top: 15px; font-style: italic;">Estructura organizacional vigente de la Fundación IPS UAM</p>
                        </div>

                        <!-- Portafolio de Servicios -->
                        <h3 class="policy-section-title" id="portafolio-servicios">🏥 Servicios Ofertados</h3>
                        <div class="info-cards-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin-bottom: 40px;">
                            <div class="info-card" style="border-left: 5px solid #2196f3; background: #fdfdfd;">
                                <div class="info-card-icon" style="background: rgba(33, 150, 243, 0.1);">🦷</div>
                                <div class="info-card-content">
                                    <h4 style="color: #1976d2;">Odontología y Especialidades</h4>
                                    <ul style="font-size: 0.85rem; padding-left: 15px; line-height: 1.4; color: #444; margin-top: 8px;">
                                        <li>Higiene Oral (Prevención)</li>
                                        <li>Odontología General</li>
                                        <li>Estomatología y Cirugía Oral</li>
                                        <li>Implantología y Endodoncia</li>
                                        <li>Periodoncia y Odontopediatría</li>
                                        <li>Rehabilitación Oral y Ortodoncia</li>
                                        <li>RX Odontológicas (Toma e interpretación)</li>
                                    </ul>
                                </div>
                            </div>
                            <div class="info-card" style="border-left: 5px solid #4caf50; background: #fdfdfd;">
                                <div class="info-card-icon" style="background: rgba(76, 175, 80, 0.1);">🏃</div>
                                <div class="info-card-content">
                                    <h4 style="color: #2e7d32;">Terapias Integrales</h4>
                                    <ul style="font-size: 0.85rem; padding-left: 15px; line-height: 1.6; color: #444; margin-top: 8px;">
                                        <li><strong>Terapia Física:</strong> Rehabilitación funcional y movimiento.</li>
                                        <li><strong>Terapia Ocupacional:</strong> Independencia y actividades diarias.</li>
                                        <li><strong>Fonoaudiología:</strong> Comunicación, lenguaje y audición.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div style="font-size: 0.7rem; color: #999; margin-top: 30px; border-top: 1px solid #eee; padding-top: 15px; text-align: center;">
                            ADAPTADO AL FORMATO SUGERIDO POR ASCOFI | NO SE AUTORIZA REPRODUCCIÓN
                        </div>
                    </div>
                `,
                quiz: [
                    { q: "¿En qué año nace la Fundación IPS UAM?", options: ["2010", "2013", "2015"], answer: 1 },
                    { q: "¿Cuál es el principal centro de atención para los programas de?", options: ["Medicina y Enfermería", "Odontología y Fisioterapia", "Psicología"], answer: 1 },
                    { q: "¿Qué valor institucional se relaciona con la rectitud e idoneidad?", options: ["Autonomía", "Honestidad", "Solidaridad"], answer: 1 },
                    { q: "¿Cuál de estos NO es un servicio de terapias ofertado?", options: ["Terapia Física", "Fonoaudiología", "Nutrición Clínica"], answer: 2 }
                ],
                requiredScore: 80
            },
            {
                id: "sub-pamec",
                title: "PAMEC",
                content: `
                    <div class="policy-container">
                        <!-- Definiciones Principales -->
                        <div class="policy-header-card" style="border-left: 6px solid #1976d2;">
                            <h3 style="color: #1976d2; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">🔍 Programa de Auditoría (PAMEC)</h3>
                            <p class="policy-description" style="font-size: 1rem;">
                                Es el mecanismo sistemático y continuo de evaluación del cumplimiento de estándares de calidad superior, que incluye:
                            </p>
                            <ul style="margin-top:15px; color:#444; font-size:0.95rem; line-height:1.7;">
                                <li>Evaluación, seguimiento y mejoramiento de procesos <strong>prioritarios</strong>.</li>
                                <li>Comparación entre <strong>calidad observada</strong> y <strong>calidad esperada</strong> (definida por guías y normas).</li>
                                <li>Adopción de medidas para corregir desviaciones y mantener la mejora.</li>
                            </ul>
                        </div>

                        <!-- Principios PAMEC -->
                        <h3 class="policy-section-title">✨ Principios Fundamentales</h3>
                        <div class="info-cards-grid">
                            <div class="info-card">
                                <div class="info-card-icon">🎯</div>
                                <div class="info-card-content">
                                    <h4>Promoción del Autocontrol</h4>
                                    <p>Fomentar que cada miembro sea responsable de su calidad.</p>
                                </div>
                            </div>
                            <div class="info-card">
                                <div class="info-card-icon">🛡️</div>
                                <div class="info-card-content">
                                    <h4>Enfoque Preventivo</h4>
                                    <p>Evitar la ocurrencia de fallas antes de que lleguen al usuario.</p>
                                </div>
                            </div>
                            <div class="info-card">
                                <div class="info-card-icon">🤝</div>
                                <div class="info-card-content">
                                    <h4>Confianza y Respeto</h4>
                                    <p>Base de las auditorías constructivas y colaborativas.</p>
                                </div>
                            </div>
                            <div class="info-card">
                                <div class="info-card-icon">✅</div>
                                <div class="info-card-content">
                                    <h4>Validez y Confiabilidad</h4>
                                    <p>Datos reales, verificables y técnicamente sólidos.</p>
                                </div>
                            </div>
                        </div>

                        <!-- Niveles de Auditoría -->
                        <h3 class="policy-section-title">📶 Niveles de Operación</h3>
                        <div class="pamec-action-card" style="border-left-color: #4caf50;">
                            <h5>💡 Autocontrol</h5>
                            <p>Cada miembro planea, ejecuta, verifica y ajusta sus propios procedimientos según la normativa vigente y la organización.</p>
                        </div>
                        <div class="pamec-action-card" style="border-left-color: #2196f3;">
                            <h5>👥 Auditoría Interna</h5>
                            <p>Evaluación sistemática realizada en la misma institución por una instancia externa al proceso que se audita.</p>
                            <div class="pamec-example-box"><strong>Ejemplo:</strong> Auditoría de historias clínicas y medición de adherencia a guías.</div>
                        </div>
                        <div class="pamec-action-card" style="border-left-color: #9c27b0;">
                            <h5>🏛️ Auditoría Externa</h5>
                            <p>Evaluación llevada a cabo por un ente externo para verificar procesos de auditoría interna y autocontrol (Auditoría de 2do orden).</p>
                            <div class="pamec-example-box"><strong>Ejemplo:</strong> Entes de control, Secretaría de Salud de Caldas.</div>
                        </div>

                        <!-- Tipos de Acciones -->
                        <h3 class="policy-section-title">⚡ Tipos de Acciones</h3>
                        <div class="info-cards-grid">
                            <div class="info-card" style="flex-direction: column; align-items: flex-start;">
                                <h4 style="color:#2e7d32; display:flex; align-items:center; gap:8px;">🛑 Preventivas</h4>
                                <p style="font-size:0.9rem;">Procedimientos previos a la atención para garantizar la calidad y evitar eventos adversos.</p>
                                <div class="pamec-example-box" style="width:100%;">Guías clínicas, Bioseguridad.</div>
                            </div>
                            <div class="info-card" style="flex-direction: column; align-items: flex-start;">
                                <h4 style="color:#1976d2; display:flex; align-items:center; gap:8px;">📈 Seguimiento</h4>
                                <p style="font-size:0.9rem;">Mecanismos durante la prestación para garantizar estándares continuos.</p>
                                <div class="pamec-example-box" style="width:100%;">Indicadores 0256, Satisfacción.</div>
                            </div>
                            <div class="info-card" style="flex-direction: column; align-items: flex-start;">
                                <h4 style="color:#d32f2f; display:flex; align-items:center; gap:8px;">🚨 Coyunturales</h4>
                                <p style="font-size:0.9rem;">Análisis de eventos adversos ocurridos para aplicar soluciones inmediatas.</p>
                                <div class="pamec-example-box" style="width:100%;">Protocolo de Londres.</div>
                            </div>
                        </div>

                        <!-- Ruta Crítica -->
                        <h3 class="policy-section-title">🛤️ Ruta Crítica del PAMEC</h3>
                        <div class="pamec-ruta-grid">
                            <div class="ruta-step"><div class="step-number">1</div><div class="step-text">Autoevaluación</div></div>
                            <div class="ruta-step"><div class="step-number">2</div><div class="step-text">Selección de procesos</div></div>
                            <div class="ruta-step"><div class="step-number">3</div><div class="step-text">Priorización de prácticas</div></div>
                            <div class="ruta-step"><div class="step-number">4</div><div class="step-text">Definición calidad esperada</div></div>
                            <div class="ruta-step active-phase"><div class="step-number">5</div><div class="step-text">Medición inicial del desempeño</div></div>
                            <div class="ruta-step"><div class="step-number">6</div><div class="step-text">Plan de acción</div></div>
                            <div class="ruta-step"><div class="step-number">7</div><div class="step-text">Ejecución plan de acción</div></div>
                            <div class="ruta-step"><div class="step-number">8</div><div class="step-text">Evaluación del mejoramiento</div></div>
                            <div class="ruta-step"><div class="step-number">9</div><div class="step-text">Aprendizaje organizacional</div></div>
                        </div>

                        <!-- PAMEC en FIPS UAM -->
                        <div style="background: #f0f7ff; padding: 25px; border-radius: 16px; margin-top: 30px; border: 1px solid #d0e3ff; margin-bottom: 30px;">
                            <h3 style="color: #0d47a1; margin-top: 0;">🏁 PAMEC en la Fundación IPS UAM</h3>
                            <p style="font-size: 0.95rem; margin-bottom: 20px;">Implementamos actividades de evaluación y mejoramiento de procesos prioritarios, comparando la <strong>calidad observada</strong> con la <strong>calidad esperada</strong> definida en normas técnicas.</p>
                            
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                                <div style="background: white; padding: 15px; border-radius: 10px; border-left: 5px solid #1976d2;">
                                    <h5 style="margin: 0 0 10px 0; color: #1565c0;">📍 Niveles de Auditoría</h5>
                                    <ul style="font-size: 0.8rem; padding-left: 15px; margin: 0;">
                                        <li><strong>Autocontrol:</strong> Responsabilidad individual en el proceso.</li>
                                        <li><strong>Auditoría Interna:</strong> Evaluación institucional propia.</li>
                                        <li><strong>Auditoría Externa:</strong> Evaluación por entes externos.</li>
                                    </ul>
                                </div>
                                <div style="background: white; padding: 15px; border-radius: 10px; border-left: 5px solid #2e7d32;">
                                    <h5 style="margin: 0 0 10px 0; color: #2e7d32;">⚡ Tipos de Acción</h5>
                                    <ul style="font-size: 0.8rem; padding-left: 15px; margin: 0;">
                                        <li><strong>Preventivas:</strong> Para evitar fallas futuras.</li>
                                        <li><strong>De Control:</strong> Durante el desarrollo del proceso.</li>
                                        <li><strong>De Seguimiento:</strong> Evaluación de resultados finales.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <!-- Principios -->
                        <h3 class="policy-section-title">⚖️ Principios del Mejoramiento</h3>
                        <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 40px;">
                            <span class="participant-chip" style="background: #e3f2fd; color: #0d47a1;">✅ Promoción del Autocontrol</span>
                            <span class="participant-chip" style="background: #e3f2fd; color: #0d47a1;">🛡️ Enfoque Preventivo</span>
                            <span class="participant-chip" style="background: #e3f2fd; color: #0d47a1;">🤝 Confianza y Respeto</span>
                            <span class="participant-chip" style="background: #e3f2fd; color: #0d47a1;">✨ Sencillez</span>
                            <span class="participant-chip" style="background: #e3f2fd; color: #0d47a1;">📊 Confiabilidad</span>
                            <span class="participant-chip" style="background: #e3f2fd; color: #0d47a1;">🎯 Validez</span>
                        </div>

                        <div style="font-size: 0.7rem; color: #999; border-top: 1px solid #eee; padding-top: 15px; text-align: center;">
                            PROGRAMA DE AUDITORIA PARA EL MEJORAMIENTO DE LA CALIDAD (PAMEC) | FUNDACIÓN IPS UAM
                        </div>
                    </div>
                `,
                quiz: [
                    { q: "¿En qué nivel de la ruta crítica se encuentra actualmente la FIPS UAM?", options: ["Autoevaluación", "Medición inicial del desempeño", "Plan de acción"], answer: 1 },
                    { q: "¿Cuáles son los niveles en los que opera la auditoría?", options: ["Individual, Grupal y Social", "Autocontrol, Auditoría Interna y Auditoría Externa", "Local, Regional y Nacional"], answer: 1 },
                    { q: "¿Qué tipos de acciones incluye el PAMEC?", options: ["Sancionatorias y punitivas", "Preventivas, de Control y de Seguimiento", "Solo correctivas"], answer: 1 },
                    { q: "El autocontrol implica que cada miembro sea responsable de supervisar sus propios procesos.", options: ["Verdadero", "Falso"], answer: 0 }
                ],
                requiredScore: 80
            },
            {
                id: "sub-usuario",
                title: "Experiencia del Usuario",
                content: `
                    <div class="policy-container">
                        <div class="policy-header-card" style="background: linear-gradient(135deg, #1565c0, #0d47a1); color: white; border-radius: 12px; padding: 25px; margin-bottom: 30px;">
                            <h2 style="margin: 0 0 10px 0;">🤝 Experiencia del Usuario y Humanización</h2>
                            <p style="margin: 0; opacity: 0.9; font-size: 1.05rem;">Garantizamos una atención integral, digna y centrada en la persona a través de nuestro Sistema de Información y Atención al Usuario (SIAU).</p>
                        </div>

                        <!-- SECCIÓN SIAU -->
                        <h3 class="policy-section-title">🏢 SIAU: Sistema de Información y Atención al Usuario</h3>
                        <p>Es el conjunto de procesos destinados a proteger a los usuarios, mejorar la calidad y garantizar la satisfacción de necesidades individuales y comunitarias.</p>
                        
                        <div class="mechanism-grid" style="margin-bottom: 35px;">
                            <div class="mechanism-card" style="background: #f8f9fa; border: 1px solid #e3f2fd; color: #333;">
                                <div class="mechanism-tag" style="background: #1976d2;">Ubicación</div>
                                <h4 style="color: #1565c0;">Área de Recepción</h4>
                                <p style="font-size: 0.9rem;">Punto central de información sobre oferta de servicios, flujos de atención, bioseguridad y derechos/deberes.</p>
                            </div>
                            <div class="mechanism-card" style="background: #e3f2fd; border: 1px solid #bbdefb; color: #333;">
                                <div class="mechanism-tag" style="background: #1e88e5;">Canales</div>
                                <h4 style="color: #1565c0;">Contacto Directo</h4>
                                <ul style="list-style: none; padding: 0; font-size: 0.85rem; margin-top: 10px;">
                                    <li style="margin-bottom: 5px;">📞 <strong>Tel:</strong> 6068727272 ext 803/192</li>
                                    <li style="margin-bottom: 5px;">🕒 <strong>Horario:</strong> L-V 7am a 6pm</li>
                                    <li>📧 <strong>Emails:</strong> funipsuam@autonoma.edu.co</li>
                                </ul>
                            </div>
                        </div>

                        <!-- DERECHOS Y DEBERES -->
                        <h3 class="policy-section-title">⚖️ Declaración de Derechos y Deberes</h3>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 40px;">
                            <div style="background: rgba(25, 118, 210, 0.05); padding: 20px; border-radius: 12px; border-top: 5px solid #1976d2;">
                                <h4 style="color: #0d47a1; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">✅ Mis Derechos</h4>
                                <ol style="font-size: 0.85rem; padding-left: 18px; line-height: 1.5; color: #444;">
                                    <li>Recibir trato digno y ser llamado por mi nombre.</li>
                                    <li>Atención por profesional indicado y disponible.</li>
                                    <li>Información clara sobre enfermedad y costos.</li>
                                    <li>Atención segura y de calidad.</li>
                                    <li>Confidencialidad de mi historia clínica.</li>
                                    <li>Autorizar participación en investigaciones.</li>
                                    <li>Consultar o reclamar y obtener respuesta.</li>
                                </ol>
                            </div>
                            <div style="background: rgba(255, 152, 0, 0.05); padding: 20px; border-radius: 12px; border-top: 5px solid #ff9800;">
                                <h4 style="color: #e65100; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">📋 Mis Deberes</h4>
                                <ol style="font-size: 0.85rem; padding-left: 18px; line-height: 1.5; color: #444;">
                                    <li>Tratar con respeto y amabilidad al personal.</li>
                                    <li>Suministrar información completa de mi salud.</li>
                                    <li>Cumplir citas o avisar si no puedo asistir.</li>
                                    <li>Cuidar las instalaciones y bienes.</li>
                                    <li>Participar activamente en mi tratamiento.</li>
                                    <li>Acompañar a personas bajo mi cargo.</li>
                                    <li>Cumplir políticas y cancelar servicios.</li>
                                </ol>
                            </div>
                        </div>

                        <!-- SATISFACCION Y MANIFESTACIONES -->
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 40px;">
                            <div class="info-card" style="background: #f1f8e9; border: 1px solid #c5e1a5; padding: 20px; border-radius: 12px;">
                                <h4 style="color: #2e7d32; margin-bottom: 10px;">📊 Medición de Satisfacción</h4>
                                <p style="font-size: 0.85rem;">Tabulamos encuestas de satisfacción para generar indicadores de gestión. Tomamos medidas correctivas ante cualquier desviación detectada.</p>
                            </div>
                            <div class="info-card" style="background: #fff3e0; border: 1px solid #ffe0b2; padding: 20px; border-radius: 12px;">
                                <h4 style="color: #ef6c00; margin-bottom: 10px;">📮 Gestión de Sugerencias</h4>
                                <p style="font-size: 0.85rem;">Buzones abiertos semanalmente. Todas las manifestaciones son analizadas en comité administrativo para la toma de decisiones.</p>
                            </div>
                        </div>

                        <!-- HUMANIZACIÓN -->
                        <h3 class="policy-section-title">✨ Decálogo de Humanización</h3>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-bottom: 40px;">
                            <div style="background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); text-align: center; border: 1px solid #eee;">
                                <div style="font-size: 2rem; margin-bottom: 10px;">🏛️</div>
                                <h5 style="margin: 0 0 8px 0; color: #1565c0;">Cultura Interna</h5>
                                <p style="font-size: 0.8rem; color: #666; margin: 0;">Personal capacitado para ofrecer apoyo integral.</p>
                            </div>
                            <div style="background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); text-align: center; border: 1px solid #eee;">
                                <div style="font-size: 2rem; margin-bottom: 10px;">🎯</div>
                                <h5 style="margin: 0 0 8px 0; color: #1565c0;">Necesidades</h5>
                                <p style="font-size: 0.8rem; color: #666; margin: 0;">Servicios que satisfacen las expectativas del paciente.</p>
                            </div>
                            <div style="background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); text-align: center; border: 1px solid #eee;">
                                <div style="font-size: 2rem; margin-bottom: 10px;">🤝</div>
                                <h5 style="margin: 0 0 8px 0; color: #1565c0;">Dignidad</h5>
                                <p style="font-size: 0.8rem; color: #666; margin: 0;">Respeto absoluto y calidad humana en cada trato.</p>
                            </div>
                            <div style="background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); text-align: center; border: 1px solid #eee;">
                                <div style="font-size: 2rem; margin-bottom: 10px;">⚡</div>
                                <h5 style="margin: 0 0 8px 0; color: #1565c0;">Empoderamiento</h5>
                                <p style="font-size: 0.8rem; color: #666; margin: 0;">Apoyamos la independencia y fortaleza del paciente.</p>
                            </div>
                        </div>

                        <!-- PREFERENCIAL -->
                        <div style="background: #f8f9fa; border-radius: 15px; padding: 25px; border-left: 6px solid #1976d2; margin-bottom: 40px;">
                            <h3 style="color: #0d47a1; margin-top: 0;">♿ Protocolo de Atención Preferencial</h3>
                            <p style="font-size: 0.95rem; margin-bottom: 20px;">Garantizamos acceso prioritario y exoneración de turnos a:</p>
                            <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 25px;">
                                <span class="participant-chip" style="background: #e3f2fd; color: #0d47a1;">🤰 Gestantes (>6 meses)</span>
                                <span class="participant-chip" style="background: #e3f2fd; color: #0d47a1;">👴 Adultos > 62 años</span>
                                <span class="participant-chip" style="background: #e3f2fd; color: #0d47a1;">♿ Discapacidad</span>
                                <span class="participant-chip" style="background: #e3f2fd; color: #0d47a1;">🌍 Grupos Étnicos</span>
                            </div>
                            <h5 style="margin-bottom: 10px; color: #1565c0;">Infraestructura e Inclusión:</h5>
                            <ul style="font-size: 0.85rem; columns: 2; color: #555;">
                                <li>Ventanillas de atención exclusiva.</li>
                                <li>Baños adaptados.</li>
                                <li>Disponibilidad de sillas de ruedas.</li>
                                <li>Espacios amplios en consultorios.</li>
                            </ul>
                        </div>

                        <!-- VÍCTIMAS CONFLICTO -->
                        <div style="background: #fff8f8; border-radius: 15px; padding: 25px; border-left: 6px solid #d32f2f; margin-bottom: 30px;">
                            <h3 style="color: #c62828; margin-top: 0;">🕊️ Atención a Víctimas del Conflicto</h3>
                            <p style="font-size: 0.9rem; margin-bottom: 15px;">Brindamos atención integral con enfoque psicosocial, ético y empático, superando estándares legales para la reparación en salud.</p>
                            <div style="background: white; padding: 15px; border-radius: 10px; font-size: 0.85rem; border: 1px solid #ffdada;">
                                ✔️ <strong>Privacidad y Dignidad:</strong> Respeto total a la confidencialidad.<br>
                                ✔️ <strong>Participación:</strong> Inclusión del paciente en la toma de decisiones.<br>
                                ✔️ <strong>Integralidad:</strong> Planes que contemplan afectaciones físicas y psicosociales.
                            </div>
                        </div>

                        <!-- Información de Pie de Página -->
                        <div style="font-size: 0.7rem; color: #999; margin-top: 50px; border-top: 1px solid #eee; padding-top: 15px; text-align: center;">
                            CÓDIGO: FUNIPS-TH-CI-002 | VERSIÓN: 2 | ACTUALIZACIÓN: 12/09/2023<br>
                            ADAPTADO AL FORMATO SUGERIDO POR ASCOFI | NO SE AUTORIZA REPRODUCCIÓN
                        </div>
                    </div>
                `,
                quiz: [
                    { q: "¿Qué significan las siglas SIAU?", options: ["Sistema de Identificación y Alta de Usuarios", "Sistema de Información y Atención al Usuario", "Servicio de Integración y Atención Universal"], answer: 1 },
                    { q: "¿Cuál es un deber del usuario?", options: ["Ser llamado por su nombre", "Suministrar información completa de su salud", "Privacidad durante la atención"], answer: 1 },
                    { q: "¿Quiénes tienen prioridad en la atención preferencial?", options: ["Acompañantes de pacientes", "Madres gestantes mayor a 6 meses", "Estudiantes universitarios"], answer: 1 },
                    { q: "¿Con qué frecuencia se abren los buzones de sugerencias?", options: ["Diariamente", "Quincenalmente", "Semanalmente"], answer: 2 },
                    { q: "En caso de no poder asistir a una cita, el deber del usuario es:", options: ["Esperar a que lo llamen", "No hacer nada", "Avisar en caso de no poder asistir"], answer: 2 }
                ],
                requiredScore: 80
            },
            {
                id: "sub-seguridad",
                title: "Seguridad del Paciente",
                content: `
                    <div class="policy-container">
                        <div class="policy-header-card" style="background: linear-gradient(135deg, #1b5e20, #2e7d32); color: white; border-radius: 12px; padding: 25px; margin-bottom: 30px;">
                            <h2 style="margin: 0 0 10px 0;">🛡️ Seguridad del Paciente</h2>
                            <p style="margin: 0; opacity: 0.9; font-size: 1.05rem;">La seguridad es un compromiso ético y obligatorio para garantizar una atención libre de daños evitables.</p>
                        </div>

                        <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 20px; margin-bottom: 40px;">
                            <div class="info-card" style="background: #f1f8e9; border: 1px solid #c5e1a5; padding: 25px; border-radius: 15px;">
                                <h3 style="color: #2e7d32; margin-top:0;">❓ ¿Por qué es importante?</h3>
                                <p style="font-size: 0.9rem; margin-bottom: 15px;">El programa busca identificar fallas y gestionar riesgos para prevenir eventos adversos, infecciones y caídas.</p>
                                <ul style="font-size: 0.85rem; padding-left: 18px; color: #333; line-height: 1.6;">
                                    <li>Reducir infecciones (IAAS).</li>
                                    <li>Seguridad en el uso de medicamentos.</li>
                                    <li>Correcta identificación del paciente.</li>
                                    <li><strong>Marco Legal:</strong> Resolución 3100 de 2019 y Decreto 1011 de 2006.</li>
                                </ul>
                            </div>
                            <div class="info-card" style="background: #e8f5e9; border: 1px solid #a5d6a7; padding: 25px; border-radius: 15px;">
                                <h3 style="color: #1b5e20; margin-top:0;">🎯 Objetivo General</h3>
                                <p style="font-size: 0.9rem;">Garantizar una atención bajo estándares de seguridad mediante el análisis de eventos y la aplicación de <strong>barreras de defensa</strong> permanentes.</p>
                                <div style="background: white; padding: 10px; border-radius: 8px; margin-top: 15px; border: 1px dashed #2e7d32; font-size: 0.8rem; font-weight: bold; text-align: center;">
                                    "La seguridad es responsabilidad de TODA la IPS"
                                </div>
                            </div>
                        </div>

                        <!-- MODELO QUESO SUIZO -->
                        <h3 class="policy-section-title">🧠 ¿Cómo ocurren los errores?</h3>
                        <div style="background: #fff; border: 1px solid #eee; border-radius: 15px; padding: 25px; margin-bottom: 40px; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
                            <h4 style="color: #2e7d32; margin-top:0;">Modelo del Queso Suizo (James Reason)</h4>
                            <p style="font-size: 0.9rem;">Los fallos no ocurren por una sola causa. Se presentan cuando varias "tajadas" de fallas alinean sus agujeros y superan las barreras.</p>
                            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 20px;">
                                <div style="background: #fdd835; padding: 15px; border-radius: 8px; font-size: 0.75rem; text-align: center; font-weight: bold;">🔍 Identificar Fallas</div>
                                <div style="background: #ffb300; padding: 15px; border-radius: 8px; font-size: 0.75rem; text-align: center; font-weight: bold;">📊 Analizar Causas</div>
                                <div style="background: #fb8c00; padding: 15px; border-radius: 8px; font-size: 0.75rem; text-align: center; font-weight: bold;">🛡️ Poner Barreras</div>
                                <div style="background: #f4511e; padding: 15px; border-radius: 8px; font-size: 0.75rem; text-align: center; font-weight: bold; color:white;">🎓 Aprender</div>
                            </div>
                        </div>

                        <!-- PROTOCOLO DE LONDRES -->
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 40px;">
                            <div style="background: #e3f2fd; padding: 25px; border-radius: 15px; border-left: 6px solid #1976d2;">
                                <h3 style="color: #0d47a1; margin-top: 0;">🔎 Análisis Proactivo</h3>
                                <p style="font-size: 0.85rem;">Usamos el <strong>Protocolo de Londres</strong> para investigar factores contributivos sin un enfoque punitivo: buscamos aprender, no castigar.</p>
                            </div>
                            <div style="background: #f3e5f5; padding: 25px; border-radius: 15px; border-left: 6px solid #7b1fa2;">
                                <h3 style="color: #4a148c; margin-top: 0;">🔄 Ciclo PHVA</h3>
                                <p style="font-size: 0.85rem;">Seguimos la ruta de la mejora continua:<br>
                                <strong>P:</strong> Planear objetivos | <strong>H:</strong> Hacer (Implementar)<br>
                                <strong>V:</strong> Verificar resultados | <strong>A:</strong> Actuar (Corregir)</p>
                            </div>
                        </div>

                        <!-- RIESGOS -->
                        <h3 class="policy-section-title">⚖️ Principales Riesgos y Comité</h3>
                        <div style="display: grid; grid-template-columns: 2fr 1.5fr; gap: 25px; margin-bottom: 40px;">
                            <div>
                                <ul style="list-style: none; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                                    <li style="background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #eee; font-size: 0.85rem;">💊 Errores de medicación</li>
                                    <li style="background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #eee; font-size: 0.85rem;">🏥 Infecciones IAAS</li>
                                    <li style="background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #eee; font-size: 0.85rem;">🪜 Caídas de pacientes</li>
                                    <li style="background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #eee; font-size: 0.85rem;">📂 Fallas en registros</li>
                                    <li style="background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #eee; font-size: 0.85rem;">🔧 Fallas en equipos</li>
                                    <li style="background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #eee; font-size: 0.85rem;">🏢 Infraestructura</li>
                                </ul>
                            </div>
                            <div style="background: #f8f9fa; padding: 20px; border-radius: 12px; border: 1px solid #ddd;">
                                <h4 style="margin: 0 0 10px 0; color: #333;">Comité de Seguridad:</h4>
                                <p style="font-size: 0.8rem; font-weight: bold; margin-bottom: 8px;">Líder: Auditoría</p>
                                <ul style="font-size: 0.75rem; padding-left: 15px; color: #666;">
                                    <li>Capacitar permanentemente.</li>
                                    <li>Analizar cada evento reportado.</li>
                                    <li>Promover cultura de seguridad.</li>
                                </ul>
                            </div>
                        </div>

                        <!-- MENSAJE FINAL -->
                        <div style="background: #e8f5e9; padding: 20px; border-radius: 12px; text-align: center; border: 1px solid #a5d6a7;">
                            <h4 style="color: #2e7d32; margin: 0 0 10px 0;">✅ Cultura del Reporte</h4>
                            <p style="font-size: 0.9rem; margin: 0; color: #2e7d32;">El reporte es una herramienta de aprendizaje, NO de sanción. Reportar oportunamente protege al paciente y al profesional.</p>
                        </div>

                        <div style="font-size: 0.7rem; color: #999; margin-top: 40px; border-top: 1px solid #eee; padding-top: 15px; text-align: center;">
                            CÓDIGO: FUNIPS-TH-CI-002 | ACTUALIZACIÓN: 12/09/2023 | Resolución 3100 de 2019
                        </div>
                    </div>
                `,
                quiz: [
                    { q: "¿Qué busca el Programa de Seguridad del Paciente?", options: ["Castigar errores", "Gestionar riesgos y prevenir eventos adversos", "Aumentar costos"], answer: 1 },
                    { q: "¿Cómo se llama el modelo que explica la alineación de fallas?", options: ["Modelo de Cascada", "Modelo del Queso Suizo", "Modelo de Red"], answer: 1 },
                    { q: "¿Cuál es el enfoque del análisis de eventos adversos?", options: ["Punitivo y sancionatorio", "No punitivo y de aprendizaje", "Ignorar las causas"], answer: 1 },
                    { q: "¿En qué resolución se fundamenta actualmente la Seguridad del Paciente?", options: ["Resolución 100", "Resolución 3100 de 2019", "Decreto 50"], answer: 1 },
                    { q: "¿Quién es el responsable del Comité de Seguridad?", options: ["Contador", "Líder de Auditoría", "Mantenimiento"], answer: 1 }
                ],
                requiredScore: 80
            },
            {
                id: "sub-docencia",
                title: "Docencia Servicio",
                content: `
                    <div class="policy-container">
                        <div class="policy-header-card" style="background: linear-gradient(135deg, #0d47a1, #1976d2); color: white; border-radius: 12px; padding: 25px; margin-bottom: 30px;">
                            <h2 style="margin: 0 0 10px 0;">🎓 Docencia Servicio</h2>
                            <p style="margin: 0; opacity: 0.9; font-size: 1.05rem;">Fomentamos la formación de talento humano de alta calidad mediante convenios de práctica supervisada y ética profesional.</p>
                        </div>

                        <!-- DEFINICIÓN Y QUE REALIZA -->
                        <div style="background: white; border-radius: 15px; padding: 25px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); margin-bottom: 35px; border: 1px solid #e3f2fd;">
                            <h3 style="color: #0d47a1; margin-top: 0;">❓ ¿Qué es Docencia Servicio?</h3>
                            <p style="font-size: 1rem; color: #444; line-height: 1.6; border-left: 4px solid #1976d2; padding-left: 15px; margin-bottom: 25px;">
                                Es un <strong>acuerdo de voluntades</strong> suscrito entre las instituciones, frente a las condiciones, compromisos y responsabilidades de cada una de las partes.
                            </p>
                            
                            <h4 style="color: #1565c0; margin-bottom: 15px;">¿Qué realiza?</h4>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                                <div style="display: flex; align-items: flex-start; gap: 10px; font-size: 0.9rem; color: #555;">
                                    <span style="color: #1976d2; font-size: 1.2rem;">🔵</span>
                                    <span>Identifica las competencias que puede desarrollar el estudiante en cada clínica.</span>
                                </div>
                                <div style="display: flex; align-items: flex-start; gap: 10px; font-size: 0.9rem; color: #555;">
                                    <span style="color: #1976d2; font-size: 1.2rem;">🔵</span>
                                    <span>Valoración de los recursos educativos.</span>
                                </div>
                                <div style="display: flex; align-items: flex-start; gap: 10px; font-size: 0.9rem; color: #555;">
                                    <span style="color: #1976d2; font-size: 1.2rem;">🔵</span>
                                    <span>Documentos de soporte que apoyarán el desarrollo de las prácticas formativas.</span>
                                </div>
                                <div style="display: flex; align-items: flex-start; gap: 10px; font-size: 0.9rem; color: #555;">
                                    <span style="color: #1976d2; font-size: 1.2rem;">🔵</span>
                                    <span>Diagnósticos y procedimientos más frecuentes por servicio.</span>
                                </div>
                                <div style="display: flex; align-items: flex-start; gap: 10px; font-size: 0.9rem; color: #555;">
                                    <span style="color: #1976d2; font-size: 1.2rem;">🔵</span>
                                    <span>Rondas de seguridad.</span>
                                </div>
                            </div>
                        </div>

                        <!-- LINEAMIENTOS ESTUDIANTES -->
                        <div style="background: #f0f4f8; border-radius: 15px; padding: 25px; border-left: 6px solid #1565c0; margin-bottom: 35px;">
                            <h3 style="color: #0d47a1; margin-top: 0; display: flex; align-items: center; gap: 10px;">👨‍🎓 Lineamientos de los Estudiantes</h3>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                                <div>
                                    <h5 style="margin-bottom: 10px; color: #1565c0;">Requisitos Previos:</h5>
                                    <ul style="font-size: 0.85rem; color: #444; line-height: 1.6; padding-left: 18px;">
                                        <li><strong>Aseguramiento:</strong> EPS (con portabilidad si aplica) y ARL vigente.</li>
                                        <li><strong>Salud:</strong> Esquema de vacunación completo exigido por la IPS.</li>
                                        <li><strong>Documentación:</strong> Hoja de vida completa con soportes y Paz y Salvo (periodo anterior).</li>
                                    </ul>
                                </div>
                                <div>
                                    <h5 style="margin-bottom: 10px; color: #1565c0;">Equipos e Instrumental:</h5>
                                    <ul style="font-size: 0.85rem; color: #444; line-height: 1.6; padding-left: 18px;">
                                        <li>Entrega de instrumental marcado con iniciales y código estudiantil.</li>
                                        <li>Hoja de vida de equipos, mantenimiento e INVIMA con Lote.</li>
                                        <li>Prohibido el ingreso de insumos ajenos a la IPS.</li>
                                    </ul>
                                </div>
                            </div>

                            <div style="margin-top: 20px; background: white; padding: 15px; border-radius: 10px; border: 1px dashed #1565c0;">
                                <h5 style="margin: 0 0 8px 0; color: #0d47a1;">🧴 Bioseguridad y Comportamiento:</h5>
                                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; font-size: 0.8rem; color: #555;">
                                    <div>✔️ Uso obligatorio de barreras (gorro, tapabocas, guantes, bata, careta) solo en áreas de atención.</div>
                                    <div>✔️ Agendamiento mínimo con 24 horas de anticipación.</div>
                                    <div>✔️ Respeto estricto de horarios y puestos de trabajo asignados.</div>
                                    <div>✔️ Prohibido tomar fotos o copias de la Historia Clínica (documento legal).</div>
                                </div>
                            </div>
                        </div>

                        <!-- OBLIGACIONES DOCENTES -->
                        <div style="background: #effaf3; border-radius: 15px; padding: 25px; border-left: 6px solid #2e7d32; margin-bottom: 35px;">
                            <h3 style="color: #1b5e20; margin-top: 0; display: flex; align-items: center; gap: 10px;">👨‍🏫 Obligaciones de los Docentes</h3>
                            <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 20px;">
                                <div>
                                    <ul style="font-size: 0.85rem; color: #333; line-height: 1.7;">
                                        <li><strong>Supervisión Permanente:</strong> Responsable de todos los momentos de la atención (incluye RX) según plan de delegación progresiva.</li>
                                        <li><strong>Gestión Clínica:</strong> Apertura, cierre y diligenciamiento de historias clínicas bajo normatividad.</li>
                                        <li><strong>Garantía de Calidad:</strong> Velar por la resolución integral de las necesidades del paciente.</li>
                                        <li><strong>Consentimiento Informado:</strong> Responsabilidad del correcto diligenciamiento previo a la atención.</li>
                                    </ul>
                                </div>
                                <div style="background: rgba(46, 125, 50, 0.05); padding: 15px; border-radius: 10px; border: 1px solid #c8e6c9;">
                                    <h5 style="margin: 0 0 10px 0; color: #1b5e20;">Responsabilidades Clave:</h5>
                                    <p style="font-size: 0.75rem; color: #444; margin-bottom: 10px;">✔️ Asignación de pacientes a estudiantes.</p>
                                    <p style="font-size: 0.75rem; color: #444; margin-bottom: 10px;">✔️ Garantizar competencias para atención segura.</p>
                                    <p style="font-size: 0.75rem; color: #444;">✔️ Uso permanente de EPP en clínica.</p>
                                </div>
                            </div>
                        </div>

                        <div style="background: #fff8e1; padding: 15px; border-radius: 10px; text-align: center; border: 1px solid #ffecb3;">
                            <p style="font-size: 0.85rem; color: #a57000; margin: 0; font-weight: bold;">⚠️ Recordatorio Legal: La historia clínica pertenece solo al paciente. No se permite reproducción ni difusión.</p>
                        </div>
                    </div>
                `,
                quiz: [
                    { q: "¿Quién es el responsable final del diligenciamiento e interpretación radiográfica?", options: ["El estudiante solo", "El docente supervisor", "El recepcionista"], answer: 1 },
                    { q: "¿Con cuánta anticipación mínima se debe realizar el agendamiento?", options: ["12 horas", "24 horas", "48 horas"], answer: 1 },
                    { q: "¿Los estudiantes pueden traer sus propios medicamentos para pacientes?", options: ["Sí, si son comerciales", "No, solo los provistos por la IPS", "Solo si el paciente lo pide"], answer: 1 },
                    { q: "¿Qué programa debe reportar más de 3 inasistencias a la coordinación?", options: ["Odontología", "Fisioterapia", "Docencia Servicio"], answer: 1 },
                    { q: "¿Qué documento debe diligenciarse ANTES de iniciar la atención clínica?", options: ["Cédula", "Consentimiento Informado", "Factura"], answer: 1 }
                ],
                requiredScore: 80
            },
            {
                id: "sub-tramites",
                title: "Trámites Administrativos",
                content: `
                    <div class="policy-container">
                        <div class="policy-header-card" style="background: linear-gradient(135deg, #1976d2, #1565c0); color: white; border-radius: 12px; padding: 25px; margin-bottom: 30px;">
                            <h2 style="margin: 0 0 10px 0;">📋 Trámites Administrativos</h2>
                            <p style="margin: 0; opacity: 0.9; font-size: 1.05rem;">Guía para la gestión de mesas de servicio y el correcto diligenciamiento del consentimiento informado.</p>
                        </div>

                        <!-- MESAS DE SERVICIO -->
                        <div style="background: white; border-radius: 15px; padding: 25px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); margin-bottom: 35px; border: 1px solid #e3f2fd;">
                            <h3 style="color: #0d47a1; margin-top: 0; display: flex; align-items: center; gap: 10px;">🛠️ Mesas de Servicio</h3>
                            <p style="font-size: 0.95rem; color: #444; line-height: 1.6; margin-bottom: 20px;">
                                Su propósito principal es facilitar a los estudiantes la <strong>reserva del instrumental e insumos</strong> necesarios para sus prácticas.
                            </p>
                            
                            <div style="background: #f1f8ff; padding: 20px; border-radius: 12px; margin-bottom: 20px;">
                                <h5 style="margin: 0 0 10px 0; color: #1565c0;">Pasos para crear una Mesa de Servicio:</h5>
                                <ol style="font-size: 0.85rem; color: #333; line-height: 1.7;">
                                    <li>Ingresar a: <a href="https://mesadeservicio.autonoma.edu.co/login" target="_blank" style="color: #1976d2; font-weight: bold;">mesadeservicio.autonoma.edu.co/login</a></li>
                                    <li>Hacer clic en <strong>"Nueva Solicitud"</strong>.</li>
                                    <li><strong>Seleccionar Área y Servicio:</strong> En el campo Área elija <em>"Clínica Odontológica - Área de materiales"</em>. Luego elija el servicio donde se hará la atención.</li>
                                    <li><strong>Asunto:</strong> Indicar la clínica asignada (ej. Clínica integral adultos II, Cirugía I, etc.).</li>
                                    <li><strong>Descripción:</strong> Detallar los insumos adicionales o información necesaria.</li>
                                    <li><strong>Adjuntar:</strong> Si requiere formatos, descárguelos en <a href="https://drive.google.com/drive/folders/0B0Z0WGdGweOjNlhIOEF6NG9SM2s?resourcekey=0-ZUbzRvOqJx7VJLemWdq2AQ" target="_blank" style="color: #1976d2;">este enlace</a>.</li>
                                </ol>
                            </div>
                        </div>

                        <!-- CONSENTIMIENTO INFORMADO -->
                        <div style="background: #ffffff; border-radius: 15px; padding: 25px; border: 1px solid #c8e6c9; margin-bottom: 35px;">
                            <h3 style="color: #2e7d32; margin-top: 0; display: flex; align-items: center; gap: 10px;">📝 Consentimiento Informado</h3>
                            <p style="font-size: 0.9rem; color: #555; margin-bottom: 20px;">Es un documento legal obligatorio que debe ser diligenciado en su totalidad antes de iniciar cualquier atención.</p>
                            
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                                <div style="background: #f9f9f9; padding: 15px; border-radius: 10px;">
                                    <h5 style="margin: 0 0 8px 0; color: #2e7d32;">Pasos de Diligenciamiento:</h5>
                                    <ul style="font-size: 0.8rem; color: #444; line-height: 1.5; padding-left: 15px;">
                                        <li><strong>Paso 1-3:</strong> Nombre completo, edad y número de documento del paciente.</li>
                                        <li><strong>Paso 4-5:</strong> Solo para menores de edad o discapacidad (firma de representante legal y parentesco).</li>
                                        <li><strong>Paso 6:</strong> Indicar día, mes y año de atención.</li>
                                        <li><strong>Paso 7-8:</strong> Diagnóstico odontológico y plan de tratamiento.</li>
                                        <li><strong>Paso 9:</strong> Explicar riesgos (ulceración, alergias, inflamación, etc.) y marcar con X.</li>
                                    </ul>
                                </div>
                                <div style="background: #f9f9f9; padding: 15px; border-radius: 10px;">
                                    <h5 style="margin: 0 0 8px 0; color: #2e7d32;">Firmas Obligatorias:</h5>
                                    <ul style="font-size: 0.8rem; color: #444; line-height: 1.5; padding-left: 15px;">
                                        <li><strong>Paso 10:</strong> Firma del paciente (o acudiente si es menor).</li>
                                        <li><strong>Paso 11:</strong> Firma del docente y número de tarjeta profesional.</li>
                                        <li><strong>Paso 12:</strong> Firma y nombre del estudiante.</li>
                                        <li><strong>Paso 13:</strong> Huella del paciente o representante legal.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div style="background: #fff3e0; padding: 15px; border-radius: 10px; border: 1px solid #ffe0b2; text-align: center; margin-bottom: 35px;">
                            <p style="font-size: 0.85rem; color: #e65100; margin: 0;"><strong>⚠️ Importante:</strong> Sin el consentimiento debidamente firmado por las tres partes (docente, estudiante y paciente) NO se puede iniciar la práctica.</p>
                        </div>

                        <!-- HISTORIA CLÍNICA -->
                        <div style="background: #ffffff; border-radius: 15px; padding: 25px; border: 1px solid #bbdefb; margin-bottom: 35px; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
                            <h3 style="color: #0d47a1; margin-top: 0; display: flex; align-items: center; gap: 10px;">📋 Historia Clínica</h3>
                            <p style="font-size: 0.95rem; color: #444; line-height: 1.6; margin-bottom: 20px;">
                                En la <strong>FUNDACIÓN IPS UAM</strong>, la Historia Clínica es el documento privado de tipo técnico, clínico y legal, de <strong>OBLIGATORIO diligenciamiento</strong> y sometido a reserva.
                            </p>

                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                                <div style="background: #fff8e1; padding: 20px; border-radius: 12px; border: 1px solid #ffe0b2;">
                                    <h5 style="margin: 0 0 12px 0; color: #e65100;">📍 Requisitos de la Historia Clínica:</h5>
                                    <ul style="font-size: 0.85rem; color: #444; line-height: 1.8; padding-left: 18px;">
                                        <li><strong>Veracidad:</strong> Datos reales y comprobables.</li>
                                        <li><strong>Exactitud:</strong> Información precisa del estado del paciente.</li>
                                        <li><strong>Rigor técnico:</strong> Cumplimiento de estándares de salud.</li>
                                        <li><strong>Identificación del profesional:</strong> Firma y registro de quien atiende.</li>
                                    </ul>
                                </div>
                                <div style="background: #f0f7ff; padding: 20px; border-radius: 12px; border: 1px solid #d1e3ff;">
                                    <h5 style="margin: 0 0 12px 0; color: #0d47a1;">🔗 Enlaces de Interés:</h5>
                                    <ul style="font-size: 0.85rem; color: #333; line-height: 1.8; list-style: none; padding: 0;">
                                        <li style="margin-bottom: 10px; display: flex; align-items: flex-start; gap: 8px;">
                                            <span>🔹</span>
                                            <div>
                                                <a href="https://drive.google.com/file/d/1j8UAIX_u_bxFk8-_TSTKOkDmALN_ZB57/view?usp=sharing" target="_blank" style="color: #1976d2; font-weight: bold; text-decoration: none;">Acceso al sistema Oficlinic</a>
                                            </div>
                                        </li>
                                        <li style="margin-bottom: 10px; display: flex; align-items: flex-start; gap: 8px;">
                                            <span>🔹</span>
                                            <span style="font-weight: 500;">Abrir agenda diaria</span>
                                        </li>
                                        <li style="display: flex; align-items: flex-start; gap: 8px;">
                                            <span>🔹</span>
                                            <div>
                                                <a href="https://drive.google.com/file/d/1mpyLRkiPinJH1MgMSAaKi_UjdE58z_0q/view?usp=sharing" target="_blank" style="color: #1976d2; font-weight: bold; text-decoration: none;">Consultar Historia Clínica</a>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                `,
                quiz: [
                    { q: "¿En qué área se debe crear la solicitud para préstamos en Mesas de Servicio?", options: ["Clínica Odontológica - Área de materiales", "Gerencia General", "Recepción"], answer: 0 },
                    { q: "¿Qué información se debe poner en el campo 'Asunto' de la Mesa de Servicio?", options: ["El nombre del docente", "La clínica en la que está asignado", "La fecha de hoy"], answer: 1 },
                    { q: "¿Quiénes deben firmar el consentimiento informado?", options: ["Solo el paciente", "Solo el estudiante", "Docente, Estudiante y Paciente"], answer: 2 },
                    { q: "¿Qué se debe omitir en el consentimiento para menores de edad?", options: ["El diagnóstico", "La firma del representante legal", "Nada, es obligatorio su diligenciamiento"], answer: 2 },
                    { q: "¿En qué paso se explican los riesgos y posibles complicaciones?", options: ["Paso 1", "Paso 9", "Paso 13"], answer: 1 },
                    { q: "La Historia Clínica es un documento:", options: ["Público y de libre acceso", "Privado, de obligatorio diligenciamiento y bajo reserva", "Opcional según criterio del odontólogo"], answer: 1 }
                ],
                requiredScore: 80
            }
        ]
    }
];

const app = {
    state: {
        users: JSON.parse(localStorage.getItem('ppss_users')) || [],
        courses: JSON.parse(localStorage.getItem('ppss_courses')) || mockCourses,
        enrollments: JSON.parse(localStorage.getItem('ppss_enrollments')) || [],
        currentUser: null,
        currentCourse: null,
        currentSubmodule: null,
        editingCourseId: null, // ID del curso siendo editado (null = nuevo)
        editQuizQuestions: []  // Preguntas temporales del editor
    },

    save() {
        localStorage.setItem('ppss_users', JSON.stringify(this.state.users));
        localStorage.setItem('ppss_courses', JSON.stringify(this.state.courses));
        localStorage.setItem('ppss_enrollments', JSON.stringify(this.state.enrollments));
    },

    init() {
        // --- PARCHE DE ACTUALIZACIÓN: Aseguramos que el esquema de Inducción esté consolidado ---
        let storedCourses = JSON.parse(localStorage.getItem('ppss_courses'));
        const hasInduction = storedCourses && storedCourses.find(c => String(c.id) === "3" && c.isParent);

        if (!hasInduction) {
            this.state.courses = mockCourses;
            this.save();
        } else {
            // Sincronizar contenido interactivo si es necesario
            const induction = storedCourses.find(c => String(c.id) === "3");
            const freshInduction = mockCourses.find(c => c.id === 3);
            if (induction && freshInduction) {
                // Sincronizar submodulos existentes y AGREGAR los faltantes
                freshInduction.submodules.forEach(freshSub => {
                    let sub = induction.submodules.find(s => s.id === freshSub.id);

                    if (!sub) {
                        // Si el submodulo no existe en localStorage, lo agregamos del mock
                        induction.submodules.push(freshSub);
                    } else {
                        // Si ya existe, aplicamos parches de contenido si es necesario
                        const hasObsoleteHeader = sub.content && sub.content.includes("MODELO DE ATENCIÓN EN SALUD SERVICIO DE ODONTOLOGÍA");
                        const missingPortfolio = sub.id === "sub-calidad" && sub.content && !sub.content.includes("Servicios Ofertados");
                        const isNewPamecLevel = sub.id === "sub-pamec" && sub.content && sub.content.includes("Niveles de Auditoría");
                        const isNewUserExp = sub.id === "sub-usuario" && sub.content && sub.content.includes("Víctimas del Conflicto");
                        const isNewSafety = sub.id === "sub-seguridad" && sub.content && sub.content.includes("Queso Suizo");
                        const isNewDocenciaDef = sub.id === "sub-docencia" && sub.content && sub.content.includes("¿Qué es Docencia Servicio?");
                        const isNewTramites = sub.id === "sub-tramites" && sub.content && sub.content.includes("Historia Clínica");

                        if (!sub.content || sub.content.length < 5000 || hasObsoleteHeader || missingPortfolio ||
                            (sub.id === "sub-pamec" && !isNewPamecLevel) ||
                            (sub.id === "sub-usuario" && !isNewUserExp) ||
                            (sub.id === "sub-seguridad" && !isNewSafety) ||
                            (sub.id === "sub-docencia" && !isNewDocenciaDef) ||
                            (sub.id === "sub-tramites" && !isNewTramites)) {
                            sub.title = freshSub.title;
                            sub.content = freshSub.content;
                            sub.quiz = freshSub.quiz;
                        }
                    }
                });
                this.save(); // Persistir los cambios del parche
            }
            this.state.courses = storedCourses;
        }
        this.save();

        const loggedUser = JSON.parse(localStorage.getItem('ppss_logged_user'));
        if (loggedUser) {
            this.state.currentUser = loggedUser;
            this.showApp();
            return;
        }

        const rememberData = localStorage.getItem('ppss_remember');
        if (rememberData) {
            try {
                const data = JSON.parse(rememberData);
                document.getElementById('login-doc').value = data.doc;
                document.getElementById('login-pass').value = data.pass;
                document.getElementById('login-remember').checked = true;
            } catch (e) { console.error("Error cargando datos recordados", e); }
        }
    },

    // --- AUTENTICACIÓN ---
    toggleAuth(view) {
        document.getElementById('login-form').classList.remove('active');
        document.getElementById('register-form').classList.remove('active');
        document.getElementById(`${view}-form`).classList.add('active');
    },

    register() {
        const name = document.getElementById('reg-name').value.trim();
        const doc = document.getElementById('reg-doc').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const cargo = document.getElementById('reg-cargo').value.trim();
        const servicio = document.getElementById('reg-servicio').value.trim();
        const pass = document.getElementById('reg-pass').value.trim();

        if (!name || !doc || !email || !pass || !cargo || !servicio) { alert('Por favor llene todos los campos obligatorios.'); return; }

        if (this.state.users.find(u => u.doc === doc)) {
            alert('¡El documento ya está registrado!');
            return;
        }

        const newUser = { id: Date.now(), role: 'user', name, doc, email, cargo, servicio, pass, registeredAt: new Date().toISOString() };
        this.state.users.push(newUser);
        this.save();
        alert('✅ Registro exitoso. Proceda a iniciar sesión.');
        this.toggleAuth('login');
    },

    login() {
        const doc = document.getElementById('login-doc').value.trim();
        const pass = document.getElementById('login-pass').value.trim();
        const remember = document.getElementById('login-remember').checked;

        const user = this.state.users.find(u => u.doc === doc && u.pass === pass);
        if (user) {
            if (remember) {
                localStorage.setItem('ppss_remember', JSON.stringify({ doc, pass }));
            } else {
                localStorage.removeItem('ppss_remember');
            }
            this.doLogin(user);
        } else {
            alert('Documento o contraseña incorrectos.');
        }
    },

    loginAdmin() {
        // Mock admin genérico para pruebas/gerencia
        let admin = this.state.users.find(u => u.role === 'admin');
        if (!admin) {
            admin = { id: 1, role: 'admin', name: "Super Administrador", doc: "admin", cargo: "Gerencia", servicio: "Dirección", pass: "admin" };
            this.state.users.push(admin);
            this.save();
        }
        this.doLogin(admin);
    },

    showRecoverPassword() {
        document.getElementById('recover-doc').value = '';
        document.getElementById('recover-result').style.display = 'none';
        document.getElementById('recover-modal').style.display = 'flex';
    },

    recoverPassword() {
        const doc = document.getElementById('recover-doc').value.trim();
        const resultDiv = document.getElementById('recover-result');

        if (!doc) {
            alert('Por favor ingrese su documento.');
            return;
        }

        const user = this.state.users.find(u => u.doc === doc);
        resultDiv.style.display = 'block';

        if (user) {
            resultDiv.style.background = '#e8f5e9';
            resultDiv.style.color = '#1b5e20';
            resultDiv.style.border = '1px solid #c8e6c9';
            resultDiv.innerHTML = `✅ Hola <strong>${user.name}</strong>, su contraseña es: <span style="font-size: 1.1rem; font-weight: bold;">${user.pass}</span>`;
        } else {
            resultDiv.style.background = '#ffebee';
            resultDiv.style.color = '#c62828';
            resultDiv.style.border = '1px solid #ffcdd2';
            resultDiv.innerHTML = `❌ El documento <strong>${doc}</strong> no está registrado en el sistema.`;
        }
    },

    doLogin(user) {
        this.state.currentUser = user;
        localStorage.setItem('ppss_logged_user', JSON.stringify(user));
        this.showApp();
    },

    logout() {
        this.state.currentUser = null;
        localStorage.removeItem('ppss_logged_user');
        document.getElementById('app-view').style.display = 'none';
        document.getElementById('auth-view').classList.add('active');

        // Al cerrar sesión, si los datos estaban recordados los mantenemos, de lo contrario limpiamos
        const rememberData = localStorage.getItem('ppss_remember');
        if (rememberData) {
            const data = JSON.parse(rememberData);
            document.getElementById('login-doc').value = data.doc;
            document.getElementById('login-pass').value = data.pass;
            document.getElementById('login-remember').checked = true;
        } else {
            document.getElementById('login-doc').value = '';
            document.getElementById('login-pass').value = '';
            document.getElementById('login-remember').checked = false;
        }
    },

    showApp() {
        document.getElementById('auth-view').classList.remove('active');
        document.getElementById('app-view').style.display = 'flex';

        // Set info de perfil
        document.getElementById('user-name-display').innerText = this.state.currentUser.name;
        document.getElementById('user-role-display').innerText = this.state.currentUser.cargo || this.state.currentUser.role.toUpperCase();

        // Controlar menú según ROL
        if (this.state.currentUser.role === 'admin') {
            document.getElementById('menu-estudiante').style.display = 'none';
            document.getElementById('menu-admin').style.display = 'block';
            this.navigate('dashboard-admin');
        } else {
            document.getElementById('menu-estudiante').style.display = 'block';
            document.getElementById('menu-admin').style.display = 'none';
            this.navigate('dashboard-user');
        }
    },

    // --- NAVEGACIÓN ---
    navigate(sectionId) {
        // Quitar clases activas
        document.querySelectorAll('.page-section').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));

        // Activar la nueva sección
        document.getElementById(sectionId).classList.add('active');

        // Activar el item del menu si corresponde a un li con onclick="app.navigate('sectionId')"
        const items = Array.from(document.querySelectorAll('.menu-item'));
        const target = items.find(i => i.getAttribute('onclick')?.includes(sectionId));
        if (target) target.classList.add('active');

        // Renderizadores dinámicos según vista
        if (sectionId === 'dashboard-user') this.renderUserCourses();
        if (sectionId === 'certificados') this.renderCertificates();
        if (sectionId === 'dashboard-admin') this.renderAdminDashboard();
        if (sectionId === 'admin-cursos') this.renderAdminCourses();
        if (sectionId === 'admin-usuarios') this.renderAdminUsers();
    },

    // ----------------- ESPACIO DEL ESTUDIANTE -----------------
    renderUserCourses() {
        const grid = document.getElementById('user-courses-grid');
        grid.innerHTML = '';
        const userId = this.state.currentUser.id;

        this.state.courses.forEach(course => {
            let progressHtml = '';
            let passed = false;
            let statusBadge = '';

            if (course.isParent && course.submodules) {
                // Conteos de submódulos para el progreso
                const subIds = course.submodules.map(s => `${course.id}-${s.id}`);
                const userEnrols = this.state.enrollments.filter(e => e.userId === userId && subIds.includes(String(e.courseId)));
                const passedsubs = userEnrols.filter(e => e.passed).length;
                const totalSubs = course.submodules.length;
                const percent = Math.round((passedsubs / totalSubs) * 100);

                passed = passedsubs === totalSubs;
                statusBadge = passed
                    ? '<span class="status-badge badge-passed">Inducción Completada</span>'
                    : `<span class="status-badge badge-pending">Progreso: ${passedsubs} de ${totalSubs}</span>`;

                progressHtml = `
            <div class="course-progress-container" style="margin: 10px 0; background: #eee; border-radius: 10px; height: 10px; overflow: hidden; border: 1px solid #ddd;">
                <div style="width: ${percent}%; background: linear-gradient(90deg, #1976d2, #2196f3); height: 100%; transition: width 0.5s ease;"></div>
            </div>
            <p style="font-size: 0.8rem; color: #555; font-weight: 500;">${percent}% Completado</p>
        `;
            } else {
                const enrol = this.state.enrollments.find(e => e.userId === userId && String(e.courseId) === String(course.id));
                passed = enrol && enrol.passed;
                statusBadge = passed
                    ? '<span class="status-badge badge-passed">Módulo Aprobado</span>'
                    : '<span class="status-badge badge-pending">Pendiente de Evaluación</span>';

                if (passed) {
                    progressHtml = `
                <div class="course-progress-container" style="margin: 10px 0; background: #eee; border-radius: 10px; height: 10px; overflow: hidden;">
                    <div style="width: 100%; background: #2e7d32; height: 100%;"></div>
                </div>
            `;
                } else {
                    progressHtml = '<p style="font-size: 0.8rem; color: #888; margin-top:5px; font-style: italic;">Requiere evaluación final con puntaje mínimo.</p>';
                }
            }

            const btnText = passed ? 'Repasar Módulo' : (course.isParent ? 'Continuar Inducción' : 'Iniciar Formación');
            const btnClass = passed ? 'btn-secondary' : 'btn-primary';

            grid.innerHTML += `
        <div class="course-card">
            <div class="course-img">${course.isParent ? '🏢' : '📚'}</div>
            <div class="course-info">
                ${statusBadge}
                <h3 style="margin: 10px 0;">${course.title}</h3>
                ${progressHtml}
                <p style="margin-top: 8px; font-size: 0.85rem; color: #666;">⏱️ Duración: ${course.isParent ? 'Variable por componente' : course.duration}</p>
                <button class="${btnClass}" onclick="app.openCourse(${course.id})" style="margin-top: 15px; width: 100%;">${btnText}</button>
            </div>
        </div>
    `;
        });
    },

    openCourse(courseId, submoduleId = null) {
        this.navigate('course-viewer');
        const course = this.state.courses.find(c => c.id === courseId);
        this.state.currentCourse = course;

        // Reset all game sections
        document.getElementById('cv-quiz-intro').style.display = 'block';
        document.getElementById('cv-quiz-game').style.display = 'none';
        document.getElementById('cv-quiz-results').style.display = 'none';
        document.getElementById('cv-passed-section').style.display = 'none';

        if (course.isParent) {
            this.renderSubmoduleMenu();
            return;
        }

        document.getElementById('cv-title').innerText = course.title;
        document.getElementById('cv-content').innerHTML = course.content;

        // Revisar progreso si ya se aprobó o agotó intentos
        const enrol = this.state.enrollments.find(e => e.userId === this.state.currentUser.id && e.courseId === course.id);
        if (enrol && enrol.passed) {
            document.getElementById('cv-progress').style.width = '100%';
            document.getElementById('cv-quiz-intro').style.display = 'none';
            document.getElementById('cv-passed-section').style.display = 'block';
        } else if (enrol && (enrol.attempts || 0) >= 2) {
            document.getElementById('cv-progress').style.width = '50%';
            document.getElementById('cv-quiz-intro').innerHTML = `
        <div class="quiz-intro-box failed" style="border-left:6px solid #d32f2f;">
            <div class="quiz-intro-icon">⚠️</div>
            <h2>Intentos Agotados</h2>
            <p>Ha completado los 2 intentos permitidos para esta evaluación sin alcanzar el puntaje de aprobación.</p>
            <p style="margin-top:10px; font-weight:bold;">Por favor contacte al administrador para habilitar más intentos.</p>
            <button class="btn-secondary" onclick="app.navigate('dashboard-user')" style="margin-top:15px;">Volver a Cursos</button>
        </div>
    `;
        } else {
            // Simular un progreso animado indicando lectura
            document.getElementById('cv-progress').style.width = '10%';
            setTimeout(() => document.getElementById('cv-progress').style.width = '50%', 1500);
        }
    },

    renderSubmoduleMenu() {
        const course = this.state.currentCourse || this.state.courses.find(c => c.id === 3);
        if (!course) return;
        this.state.currentCourse = course;

        document.getElementById('cv-title').innerText = course.title;

        const subIds = course.submodules.map(s => `${course.id}-${s.id}`);
        const userEnrols = this.state.enrollments.filter(e => e.userId === this.state.currentUser.id && subIds.includes(String(e.courseId)));
        const passedsubs = userEnrols.filter(e => e.passed).length;
        const totalSubs = course.submodules.length;
        const totalPercent = Math.round((passedsubs / totalSubs) * 100);
        document.getElementById('cv-progress').style.width = totalPercent + '%';

        let html = `
    <div class="submodule-selection">
        <div style="display:flex; justify-content: space-between; align-items: center; margin-bottom: 25px; background: #f0f7ff; padding: 12px 20px; border-radius: 12px; border: 1px solid #d1e3ff;">
            <p style="color: #0d47a1; margin:0; font-weight: 500;">Estado de la Inducción:</p>
            <span style="background:#0d47a1; color:white; padding:5px 15px; border-radius:30px; font-size:0.9rem; font-weight:800;">
                ${passedsubs} / ${totalSubs} Completados (${totalPercent}%)
            </span>
        </div>
        <div class="submodule-grid">
`;

        course.submodules.forEach((sub, idx) => {
            const enrol = this.state.enrollments.find(e => e.userId === this.state.currentUser.id && String(e.courseId) === `${course.id}-${sub.id}`);
            const passed = enrol && enrol.passed;
            const score = enrol ? enrol.score : null;

            let badge = '';
            if (passed) {
                badge = `<span class="status-badge badge-passed">Aprobado (${score}%)</span>`;
            } else if (score !== null) {
                badge = `<span class="status-badge badge-pending" style="background:#fff3e0; color:#e65100;">Fallido (${score}%)</span>`;
            } else {
                badge = `<span class="status-badge badge-pending">Pendiente</span>`;
            }

            const icon = ["📏", "🔍", "🤝", "🛡️", "🎓", "📋"][idx] || "📄";

            html += `
        <div class="sub-card" onclick="window.app.openSubmodule('${sub.id}')">
            <div class="sub-card-icon">${icon}</div>
            <div class="sub-card-info">
                ${badge}
                <h4>${sub.title}</h4>
            </div>
        </div>
    `;
        });

        html += `</div></div>`;
        document.getElementById('cv-content').innerHTML = html;
        document.getElementById('cv-quiz-intro').style.display = 'none';
    },

    openSubmodule(subId) {
        let course = this.state.currentCourse;
        if (!course) course = this.state.courses.find(c => c.id === 3);
        if (!course) return;

        const sub = course.submodules.find(s => s.id === subId);
        if (!sub) return;

        this.state.currentCourse = course;
        this.state.currentSubmodule = sub;

        document.getElementById('cv-title').innerHTML = `<span style="font-size:0.9rem; color:#888; font-weight:normal; display:block;">Inducción Fundación IPS UAM /</span> ${sub.title}`;
        document.getElementById('cv-content').innerHTML = `
    <button class="btn-secondary btn-small" onclick="window.app.renderSubmoduleMenu()" style="margin-bottom:20px;">← Volver al Menú de Inducción</button>
    <div class="sub-content-container">${sub.content}</div>
`;

        document.getElementById('cv-quiz-intro').style.display = 'block';
        document.getElementById('cv-passed-section').style.display = 'none';

        this.state.currentCourseQuiz = sub.quiz || [];
        this.state.currentCourseRequiredScore = sub.requiredScore || 80;

        const enrol = this.state.enrollments.find(e => e.userId === this.state.currentUser.id && String(e.courseId) === `${course.id}-${sub.id}`);
        if (enrol && enrol.passed) {
            document.getElementById('cv-progress').style.width = '100%';
            document.getElementById('cv-quiz-intro').style.display = 'none';
            document.getElementById('cv-passed-section').style.display = 'block';
        } else {
            document.getElementById('cv-progress').style.width = '30%';
        }
    },

    getCourseOrSubmodule(id) {
        if (typeof id === 'string' && id.includes('-')) {
            const parts = id.split('-');
            const parentStr = parts[0];
            const subId = parts.slice(1).join('-'); // Reconstruir ID de submódulo (maneja guiones internos)

            const parent = this.state.courses.find(c => String(c.id) === String(parentStr));
            if (parent && parent.submodules) {
                return parent.submodules.find(s => String(s.id) === String(subId));
            }
        }
        return this.state.courses.find(c => String(c.id) === String(id));
    },

    getTotalEvalUnits() {
        let count = 0;
        this.state.courses.forEach(c => {
            if (c.isParent && c.submodules) {
                count += c.submodules.length;
            } else {
                count++;
            }
        });
        return count;
    },

    // =============================================
    // JUEGO INTERACTIVO DE PREGUNTAS
    // =============================================
    gameState: {
        currentQuestion: 0,
        score: 0,
        lives: 3,
        correctCount: 0,
        wrongCount: 0,
        timerInterval: null,
        timeLeft: 30,
        maxTime: 30,
        isAnswering: false
    },

    startQuizGame() {
        const course = this.state.currentCourse;
        const submodule = this.state.currentSubmodule;

        const quizData = submodule ? submodule.quiz : course.quiz;
        const courseId = submodule ? `${course.id}-${submodule.id}` : course.id;

        if (!quizData || quizData.length === 0) {
            alert('Este módulo no tiene preguntas configuradas.');
            return;
        }

        // Verificar límite de intentos antes de empezar
        const enrol = this.state.enrollments.find(e => e.userId === this.state.currentUser.id && e.courseId === courseId);
        if (enrol && !enrol.passed && (enrol.attempts || 0) >= 2) {
            alert('Ha agotado el número máximo de intentos (2).');
            return;
        }

        this.gameState.currentQuizData = quizData;
        this.gameState.currentCourseId = courseId;
        this.gameState.currentRequiredScore = submodule ? submodule.requiredScore : course.requiredScore;

        // Reset game state
        this.gameState.currentQuestion = 0;
        this.gameState.score = 0;
        this.gameState.lives = 3;
        this.gameState.correctCount = 0;
        this.gameState.wrongCount = 0;
        this.gameState.isAnswering = false;
        if (this.gameState.timerInterval) clearInterval(this.gameState.timerInterval);

        // Show game, hide others
        document.getElementById('cv-quiz-intro').style.display = 'none';
        document.getElementById('cv-quiz-game').style.display = 'block';
        document.getElementById('cv-quiz-results').style.display = 'none';
        document.getElementById('cv-passed-section').style.display = 'none';
        document.getElementById('game-feedback').style.display = 'none';

        // Setup UI
        document.getElementById('game-total-q').innerText = quizData.length;
        document.getElementById('game-score').innerText = '0';
        this.updateGameLives();

        // Show first question
        this.showGameQuestion();
    },

    showGameQuestion() {
        const quizData = this.gameState.currentQuizData;
        const qIdx = this.gameState.currentQuestion;

        if (qIdx >= quizData.length || this.gameState.lives <= 0) {
            this.endQuizGame();
            return;
        }

        const q = quizData[qIdx];
        this.gameState.isAnswering = false;

        // Update counter & progress
        document.getElementById('game-current-q').innerText = qIdx + 1;
        const progress = ((qIdx) / quizData.length) * 100;
        document.getElementById('game-progress-fill').style.width = progress + '%';

        // Hide feedback
        document.getElementById('game-feedback').style.display = 'none';

        // Show question
        document.getElementById('game-question-text').innerText = q.q;

        // Render options
        const optionsContainer = document.getElementById('game-options');
        const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
        optionsContainer.innerHTML = '';
        q.options.forEach((opt, oIdx) => {
            optionsContainer.innerHTML += `
                <button class="game-option-btn" onclick="app.selectGameAnswer(${oIdx})" id="game-opt-${oIdx}">
                    <span class="option-letter">${letters[oIdx] || (oIdx + 1)}</span>
                    <span>${opt}</span>
                </button>
            `;
        });

        // Start timer
        this.startGameTimer();
    },

    startGameTimer() {
        const maxTime = this.gameState.maxTime;
        this.gameState.timeLeft = maxTime;

        const timerText = document.getElementById('game-timer-text');
        const timerRing = document.getElementById('timer-ring');
        const circumference = 283; // 2 * PI * 45

        timerText.innerText = maxTime;
        timerText.className = 'game-timer-text';
        timerRing.className = 'timer-ring';
        timerRing.style.strokeDashoffset = '0';

        if (this.gameState.timerInterval) clearInterval(this.gameState.timerInterval);

        this.gameState.timerInterval = setInterval(() => {
            this.gameState.timeLeft--;
            const t = this.gameState.timeLeft;
            timerText.innerText = t;

            // Update ring
            const offset = circumference * (1 - t / maxTime);
            timerRing.style.strokeDashoffset = offset;

            // Color changes
            if (t <= 5) {
                timerRing.className = 'timer-ring danger';
                timerText.className = 'game-timer-text danger';
            } else if (t <= 10) {
                timerRing.className = 'timer-ring warning';
                timerText.className = 'game-timer-text warning';
            }

            // Time's up
            if (t <= 0) {
                clearInterval(this.gameState.timerInterval);
                if (!this.gameState.isAnswering) {
                    this.gameState.isAnswering = true;
                    this.handleWrongAnswer(-1);
                }
            }
        }, 1000);
    },

    selectGameAnswer(selectedIdx) {
        if (this.gameState.isAnswering) return;
        this.gameState.isAnswering = true;

        clearInterval(this.gameState.timerInterval);

        const quizData = this.gameState.currentQuizData;
        const q = quizData[this.gameState.currentQuestion];
        const correctIdx = q.answer;
        const isCorrect = selectedIdx === correctIdx;

        // Disable all buttons
        document.querySelectorAll('.game-option-btn').forEach(btn => btn.classList.add('disabled'));

        if (isCorrect) {
            this.handleCorrectAnswer(selectedIdx);
        } else {
            this.handleWrongAnswer(selectedIdx, correctIdx);
        }
    },

    handleCorrectAnswer(selectedIdx) {
        const timeBonus = Math.round(this.gameState.timeLeft * 3.3);
        const basePoints = 100;
        const totalPoints = basePoints + timeBonus;

        this.gameState.score += totalPoints;
        this.gameState.correctCount++;

        // Visual feedback
        if (selectedIdx >= 0) {
            document.getElementById(`game-opt-${selectedIdx}`).classList.add('correct');
        }

        // Update score display
        document.getElementById('game-score').innerText = this.gameState.score;

        // Show feedback
        const feedback = document.getElementById('game-feedback');
        document.getElementById('feedback-icon').innerText = '✅';
        document.getElementById('feedback-text').innerText = '¡Correcto!';
        document.getElementById('feedback-text').className = 'feedback-text correct';
        document.getElementById('feedback-points').innerText = `+${totalPoints} puntos (${timeBonus} bonus por velocidad)`;
        feedback.style.display = 'block';

        // Next question after delay
        setTimeout(() => {
            this.gameState.currentQuestion++;
            this.showGameQuestion();
        }, 1800);
    },

    handleWrongAnswer(selectedIdx, correctIdx) {
        this.gameState.lives--;
        this.gameState.wrongCount++;
        this.updateGameLives();

        // Visual feedback
        if (selectedIdx >= 0) {
            document.getElementById(`game-opt-${selectedIdx}`).classList.add('wrong');
        }
        // Show correct answer
        if (correctIdx !== undefined && correctIdx >= 0) {
            setTimeout(() => {
                const correctBtn = document.getElementById(`game-opt-${correctIdx}`);
                if (correctBtn) correctBtn.classList.add('correct');
            }, 500);
        }

        // Show feedback
        const feedback = document.getElementById('game-feedback');
        const wasTimeout = selectedIdx === -1;
        document.getElementById('feedback-icon').innerText = wasTimeout ? '⏰' : '❌';
        document.getElementById('feedback-text').innerText = wasTimeout ? '¡Se acabó el tiempo!' : '¡Respuesta incorrecta!';
        document.getElementById('feedback-text').className = 'feedback-text wrong';
        document.getElementById('feedback-points').innerText = this.gameState.lives > 0 ? `Te quedan ${this.gameState.lives} vida(s)` : '¡Sin vidas!';
        feedback.style.display = 'block';

        // Next question or end
        setTimeout(() => {
            this.gameState.currentQuestion++;
            this.showGameQuestion();
        }, 2200);
    },

    updateGameLives() {
        const livesContainer = document.getElementById('game-lives');
        const hearts = livesContainer.querySelectorAll('.life');
        hearts.forEach((heart, idx) => {
            if (idx >= this.gameState.lives) {
                heart.classList.add('lost');
            } else {
                heart.classList.remove('lost');
            }
        });
    },

    endQuizGame() {
        clearInterval(this.gameState.timerInterval);

        const course = this.state.currentCourse;
        const submodule = this.state.currentSubmodule;

        const quizData = this.gameState.currentQuizData;
        const totalQ = quizData.length;
        const correct = this.gameState.correctCount;
        const wrong = this.gameState.wrongCount;
        const score = this.gameState.score;
        const percentage = totalQ > 0 ? Math.round((correct / totalQ) * 100) : 0;
        const requiredScore = this.gameState.currentRequiredScore;
        const passed = percentage >= requiredScore;
        const courseId = this.gameState.currentCourseId;

        // Hide game, show results
        document.getElementById('cv-quiz-game').style.display = 'none';
        document.getElementById('cv-quiz-results').style.display = 'block';

        // Update results
        document.getElementById('result-correct').innerText = correct;
        document.getElementById('result-wrong').innerText = wrong;
        document.getElementById('result-score').innerText = score;
        document.getElementById('result-percent').innerText = percentage + '%';

        // Stars
        const stars = document.querySelectorAll('#results-stars .result-star');
        stars.forEach(s => s.classList.remove('earned'));
        if (percentage >= 30) setTimeout(() => stars[0].classList.add('earned'), 200);
        if (percentage >= 60) setTimeout(() => stars[1].classList.add('earned'), 500);
        if (percentage >= 90) setTimeout(() => stars[2].classList.add('earned'), 800);

        // Save enrollment (even if failed to track attempts and score)
        let enrolIdx = this.state.enrollments.findIndex(e => e.userId === this.state.currentUser.id && e.courseId === courseId);
        if (enrolIdx >= 0) {
            const currentEnrol = this.state.enrollments[enrolIdx];
            currentEnrol.attempts = (currentEnrol.attempts || 0) + 1;
            // Solo actualizar el puntaje si es mejor que el anterior o si es el primer paso
            if (percentage > (currentEnrol.score || 0)) {
                currentEnrol.score = percentage;
            }
            if (passed) currentEnrol.passed = true;
            currentEnrol.date = new Date().toISOString();
        } else {
            this.state.enrollments.push({
                id: Date.now(),
                userId: this.state.currentUser.id,
                courseId: courseId,
                passed: passed,
                score: percentage,
                attempts: 1,
                date: new Date().toISOString()
            });
        }
        this.save();

        if (passed) {
            document.getElementById('results-icon').innerText = '🏆';
            document.getElementById('results-title').innerText = '¡Felicidades! ¡Aprobado!';
            document.getElementById('results-title').className = 'results-title';
            document.getElementById('results-subtitle').innerText = `Ha completado exitosamente "${submodule ? submodule.title : course.title}"`;
            document.getElementById('btn-view-cert').style.display = 'inline-block';
            document.getElementById('cv-progress').style.width = '100%';

            // Confetti!
            this.launchConfetti();
        } else {
            document.getElementById('results-icon').innerText = '😔';
            document.getElementById('results-title').innerText = 'No aprobado';
            document.getElementById('results-title').className = 'results-title failed';

            // Lógica de intentos limitados a 2 (mínimo exigido)
            const enrol = this.state.enrollments.find(e => e.userId === this.state.currentUser.id && e.courseId === courseId);
            const remaining = 2 - enrol.attempts;

            if (remaining > 0) {
                document.getElementById('results-subtitle').innerText = `Necesita ${requiredScore}% para aprobar. Le queda ${remaining} intento. Repase el material e intente de nuevo.`;
                document.getElementById('results-actions').innerHTML = `
                    <button class="btn-secondary" onclick="app.startQuizGame()">🔄 Intentar de Nuevo (${remaining} restante)</button>
                `;
            } else {
                document.getElementById('results-subtitle').innerText = `Ha agotado sus 2 intentos reglamentarios. Por favor, comuníquese con el administrador para habilitar un nuevo intento.`;
                document.getElementById('results-actions').innerHTML = `
                    <button class="btn-secondary" onclick="${submodule ? 'app.renderSubmoduleMenu()' : 'app.navigate(\'dashboard-user\')'}">Volver</button>
                    <button class="btn-danger" style="background:#d32f2f; color:white; border:none; padding:10px 15px; border-radius:6px; cursor:not-allowed;" disabled>Sin Intentos Restantes</button>
                `;
            }
            document.getElementById('btn-view-cert').style.display = 'none';
        }
    },

    launchConfetti() {
        const container = document.getElementById('results-confetti');
        container.innerHTML = '';
        const colors = ['#0d47a1', '#1976d2', '#d4a017', '#f0c040', '#2e7d32', '#ff9800', '#e53935'];

        for (let i = 0; i < 50; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = Math.random() * 100 + '%';
            piece.style.background = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDuration = (2 + Math.random() * 2) + 's';
            piece.style.animationDelay = Math.random() * 0.5 + 's';
            piece.style.width = (6 + Math.random() * 8) + 'px';
            piece.style.height = (6 + Math.random() * 8) + 'px';
            piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            container.appendChild(piece);
        }

        // Clean up after animation
        setTimeout(() => { container.innerHTML = ''; }, 4000);
    },


    renderCertificates() {
        const tbody = document.getElementById('cert-table-body');
        tbody.innerHTML = '';

        const myPasses = this.state.enrollments.filter(e => e.userId === this.state.currentUser.id && e.passed);

        if (myPasses.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">No tiene certificados emitidos aún. Complete un curso.</td></tr>';
            return;
        }

        myPasses.forEach(enrol => {
            const courseOrSub = this.getCourseOrSubmodule(enrol.courseId);
            const dateStr = new Date(enrol.date).toLocaleDateString();

            tbody.innerHTML += `
                <tr>
                    <td><strong>${courseOrSub ? courseOrSub.title : 'N/A'}</strong></td>
                    <td>${dateStr}</td>
                    <td><span class="status-badge badge-passed">${enrol.score}%</span></td>
                    <td>
                        <button class="btn-primary btn-small" onclick="app.downloadPDF(${enrol.id})">⬇️ Descargar PDF</button>
                    </td>
                </tr>
    `;
        });
    },

    // =============================================
    // CERTIFICADO PDF - NUEVO FORMATO PROFESIONAL
    // =============================================
    downloadPDF(enrolId) {
        const enrol = this.state.enrollments.find(e => e.id === enrolId);
        const courseOrSub = this.getCourseOrSubmodule(enrol.courseId);
        const user = this.state.users.find(u => u.id === enrol.userId);

        const dateStr = new Date(enrol.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });

        // Plantilla Certificado - Formato Profesional tipo el enviado por la usuaria
        const template = `
    <div style="width: 900px; height: 580px; position: relative; font-family: 'Roboto', Arial, sans-serif; background: #ffffff; overflow: hidden;">
        
        <!-- Fondo decorativo lateral izquierdo (onda dorada) -->
        <div style="position: absolute; left: 0; top: 0; width: 80px; height: 100%; z-index: 1;">
            <svg viewBox="0 0 80 580" width="80" height="580" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,0 L60,0 C40,100 70,200 50,290 C30,380 65,480 45,580 L0,580 Z" fill="#d4a017"/>
                <path d="M0,0 L40,0 C25,100 50,200 35,290 C20,380 45,480 30,580 L0,580 Z" fill="#0d47a1"/>
            </svg>
        </div>

        <!-- Fondo decorativo esquina superior derecha -->
        <div style="position: absolute; right: 0; top: 0; width: 200px; height: 200px; z-index: 1;">
            <svg viewBox="0 0 200 200" width="200" height="200" xmlns="http://www.w3.org/2000/svg">
                <path d="M200,0 L200,200 C150,180 120,120 100,80 C80,40 40,20 0,0 Z" fill="rgba(13,71,161,0.06)"/>
            </svg>
        </div>

        <!-- Fondo decorativo esquina inferior derecha -->
        <div style="position: absolute; right: 0; bottom: 0; width: 250px; height: 150px; z-index: 1;">
            <svg viewBox="0 0 250 150" width="250" height="150" xmlns="http://www.w3.org/2000/svg">
                <path d="M250,150 L0,150 C30,120 80,100 130,85 C180,70 220,40 250,0 Z" fill="rgba(212,160,23,0.1)"/>
            </svg>
        </div>

        <!-- Contenido principal -->
        <div style="position: relative; z-index: 10; padding: 35px 50px 30px 110px; height: 100%; display: flex; flex-direction: column;">
            
            <!-- HEADER: Sello + Título -->
            <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 10px;">
                <!-- Sello circular SVG -->
                <div style="flex-shrink: 0;">
                    <svg width="90" height="90" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="48" fill="none" stroke="#0d47a1" stroke-width="3"/>
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#d4a017" stroke-width="2"/>
                        <circle cx="50" cy="50" r="32" fill="#0d47a1"/>
                        <path d="M35,50 L45,60 L65,38" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M15,30 A42,42 0 0,1 85,30" fill="none" stroke="none"/>
                        <text font-size="6.5" fill="#0d47a1" font-weight="bold" font-family="Arial" letter-spacing="1">
                            <textPath href="#sealTopPath_${enrol.id}">CERTIFICADO DE APROBACIÓN</textPath>
                        </text>
                        <defs>
                            <path id="sealTopPath_${enrol.id}" d="M12,55 A40,40 0 0,1 88,55"/>
                        </defs>
                    </svg>
                </div>
                <div>
                    <h1 style="margin: 0; font-size: 32px; color: #0d47a1; font-weight: 700; font-style: italic; line-height: 1.1;">Certificado de Aprobación</h1>
                    <p style="margin: 5px 0 0 0; font-size: 16px; color: #1976d2; font-style: italic;">El participante</p>
                </div>
            </div>

            <!-- Línea decorativa dorada -->
            <div style="height: 3px; background: linear-gradient(to right, #d4a017, #f0c040, transparent); margin: 5px 0 20px 0; border-radius: 2px;"></div>

            <!-- NOMBRE DEL PARTICIPANTE -->
            <div style="text-align: center; margin: 10px 0 15px 0;">
                <h2 style="margin: 0; font-size: 34px; color: #222; font-weight: 700; letter-spacing: 0.5px;">${user.name}</h2>
                <p style="margin: 5px 0 0 0; font-size: 13px; color: #888;">Documento: ${user.doc} | ${user.cargo || ''} - ${user.servicio || ''}</p>
            </div>

            <!-- TEXTO CENTRAL -->
            <div style="text-align: center; flex: 1; display: flex; flex-direction: column; justify-content: center;">
                <p style="margin: 0; font-size: 17px; color: #1976d2; font-style: italic; margin-bottom: 12px;">Ha completado el curso</p>
                <div style="background: #f8f9fa; border-radius: 8px; padding: 12px 30px; display: inline-block; margin: 0 auto;">
                    <p style="margin: 0; font-size: 18px; color: #333; font-weight: 600;">${courseOrSub ? courseOrSub.title : 'N/A'}</p>
                </div>
                <p style="margin: 10px 0 0 0; font-size: 13px; color: #999;">Intensidad horaria: ${courseOrSub ? (courseOrSub.duration || 'N/A') : 'N/A'} | Calificación: ${enrol.score}%</p>
            </div>

            <!-- FOOTER: Fecha + Logos + Verificación -->
            <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: auto; padding-top: 15px; border-top: 1px solid #eee;">
                <div style="text-align: center;">
                    <div style="border-bottom: 1px solid #333; width: 180px; margin-bottom: 5px;"></div>
                    <p style="font-size: 11px; margin: 0; color: #666;">Firma Digital</p>
                    <p style="font-size: 10px; margin: 0; font-weight: bold; color: #0d47a1;">Fundación IPS UAM</p>
                </div>
                <div style="text-align: center;">
                    <p style="font-size: 15px; margin: 0; color: #333; font-weight: 500;">${dateStr}</p>
                    <p style="font-size: 10px; color: #aaa; margin: 3px 0 0 0;">ID Verificación: CERT-${enrol.id}</p>
                </div>
                <div style="text-align: center;">
                    <p style="font-size: 10px; margin: 0; color: #888;">Plataforma de Formación</p>
                    <p style="font-size: 11px; margin: 0; font-weight: bold; color: #0d47a1;">PPSS - Fundación IPS UAM</p>
                </div>
            </div>
        </div>
    </div>
    `;

        const element = document.getElementById('pdf-certificate-template');
        element.style.display = 'block';
        element.innerHTML = template;

        const opt = {
            margin: 0,
            filename: `Certificado_${user.doc}_${course.id}.pdf`,
            image: { type: 'jpeg', quality: 1.0 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'px', format: [900, 580], orientation: 'landscape' }
        };

        // Usa html2pdf
        html2pdf().set(opt).from(element).save().then(() => {
            element.style.display = 'none';
        });
    },

    // =============================================
    // ESPACIO ADMINISTRATIVO
    // =============================================
    renderAdminDashboard() {
        const standardUsers = this.state.users.filter(u => u.role === 'user');

        document.getElementById('stat-users').innerText = standardUsers.length;
        document.getElementById('stat-courses').innerText = this.state.courses.length;

        const passedCount = this.state.enrollments.filter(e => e.passed).length;
        document.getElementById('stat-certs').innerText = passedCount;

        const totalEvalUnits = this.getTotalEvalUnits();
        const totalPossible = standardUsers.length * totalEvalUnits;
        let rate = totalPossible > 0 ? ((passedCount / totalPossible) * 100).toFixed(1) : 0;
        document.getElementById('stat-rate').innerText = rate + "%";

        this.renderAdminCharts();
    },

    renderAdminCharts() {
        const ctxMod = document.getElementById('chart-modules').getContext('2d');
        const labelsMod = this.state.courses.map(c => c.title.substring(0, 20) + '...');
        const dataMod = this.state.courses.map(c => this.state.enrollments.filter(e => e.courseId === c.id && e.passed).length);

        if (window.myChart1) window.myChart1.destroy();
        window.myChart1 = new Chart(ctxMod, {
            type: 'bar',
            data: {
                labels: labelsMod,
                datasets: [{
                    label: 'Módulos Aprobados',
                    data: dataMod,
                    backgroundColor: 'rgba(25,118,210,0.8)',
                    borderRadius: 6
                }]
            },
            options: { maintainAspectRatio: false }
        });

        const ctxSt = document.getElementById('chart-status').getContext('2d');

        const standardUsers = this.state.users.filter(u => u.role === 'user');
        const totalUsr = standardUsers.length;

        let fullyCompleted = 0;
        let inProgress = 0;
        const totalCourses = this.state.courses.length;

        standardUsers.forEach(u => {
            const userApprs = this.state.enrollments.filter(e => e.userId === u.id && e.passed).length;
            if (userApprs === totalCourses && totalCourses > 0) fullyCompleted++;
            else if (userApprs > 0) inProgress++;
        });

        let noAction = totalUsr - fullyCompleted - inProgress;
        if (noAction < 0) noAction = 0;

        if (window.myChart2) window.myChart2.destroy();
        window.myChart2 = new Chart(ctxSt, {
            type: 'doughnut',
            data: {
                labels: ['Completaron todo', 'En proceso', 'Sin iniciar'],
                datasets: [{
                    data: [fullyCompleted, inProgress, noAction],
                    backgroundColor: ['#2e7d32', '#ff9800', '#e0e0e0'],
                    borderWidth: 0
                }]
            },
            options: { maintainAspectRatio: false }
        });
    },

    // =============================================
    // GESTIÓN DE CURSOS (ADMIN)
    // =============================================
    renderAdminCourses() {
        const tbody = document.getElementById('admin-courses-table');
        tbody.innerHTML = '';

        this.state.courses.forEach(c => {
            let passedCount = 0;
            if (c.isParent && c.submodules) {
                passedCount = this.state.enrollments.filter(e =>
                    typeof e.courseId === 'string' &&
                    e.courseId.startsWith(`${c.id}-`) &&
                    e.passed
                ).length;
            } else {
                passedCount = this.state.enrollments.filter(e => e.courseId === c.id && e.passed).length;
            }

            tbody.innerHTML += `
                <tr class="admin-module-row">
                    <td><strong>${c.title}</strong></td>
                    <td>${c.duration}</td>
                    <td>${passedCount} ${c.isParent ? 'aprobaciones' : 'usuarios aprobados'}</td>
                    <td><span class="status-badge badge-passed">${c.isParent ? 'Módulo Padre' : 'Activo'}</span></td>
                    <td>
                        <button class="btn-small btn-primary" onclick="window.app.openEditCourse('${c.id}')">✏️ Editar</button>
                        <button class="btn-small btn-danger" onclick="window.app.deleteCourse('${c.id}')" style="margin-left:5px;">🗑️</button>
                    </td>
                </tr>
            `;

            if (c.isParent && c.submodules) {
                c.submodules.forEach(sub => {
                    const subIdString = `${c.id}-${sub.id}`;
                    const subPassed = this.state.enrollments.filter(e => String(e.courseId) === subIdString && e.passed).length;
                    tbody.innerHTML += `
                        <tr class="admin-submodule-row" style="background: #f8faff;">
                            <td style="padding-left: 40px; color: #555;">↳ ${sub.title}</td>
                            <td>-</td>
                            <td>${subPassed} usuarios aprobados</td>
                            <td><span class="status-badge" style="background:#e3f2fd; color:#0d47a1;">Submódulo</span></td>
                            <td>
                                <button class="btn-small btn-secondary" onclick="window.app.openEditCourse('${subIdString}')">✏️ Editar Contenido</button>
                            </td>
                        </tr>
                    `;
                });
            }
        });
    },

    // --- ABRIR MODAL PARA NUEVO CURSO ---
    openNewCourseModal() {
        this.state.editingCourseId = null;
        document.getElementById('modal-title').innerText = '➕ Crear Nuevo Módulo';
        document.getElementById('edit-title').value = '';
        document.getElementById('edit-duration').value = '';
        document.getElementById('edit-score').value = 100;
        document.getElementById('edit-content').innerHTML = '<p>Escriba aquí el contenido del módulo...</p>';

        // Iniciar con 1 pregunta vacía
        this.state.editQuizQuestions = [
            { q: '', options: ['', '', ''], answer: 0 }
        ];
        this.renderQuizEditor();

        document.getElementById('course-modal').style.display = 'flex';
        // Activar primera tab
        this.switchModalTab('tab-info', document.querySelector('.modal-tab'));
    },

    // --- ABRIR MODAL PARA EDITAR CURSO EXISTENTE ---
    openEditCourse(courseId) {
        const course = this.getCourseOrSubmodule(courseId);
        if (!course) return;

        this.state.editingCourseId = courseId;
        const isSub = typeof courseId === 'string' && courseId.includes('-');
        const isParent = course.isParent === true;

        document.getElementById('modal-title').innerText = isSub
            ? `✏️ Editar Submódulo: ${course.title}`
            : (isParent ? `📂 Editar Módulo Padre: ${course.title}` : `✏️ Editar Módulo: ${course.title}`);

        document.getElementById('edit-title').value = course.title || '';

        // Manejar visibilidad de duración
        const durInput = document.getElementById('edit-duration');
        durInput.value = course.duration || '';
        durInput.parentElement.style.display = isSub ? 'none' : 'block';

        document.getElementById('edit-score').value = course.requiredScore || 80;

        // Cargar contenido en el editor visual
        const editor = document.getElementById('edit-content');
        editor.innerHTML = course.content || (isParent ? '<p style="color:#888;">Este es un módulo padre. Puede editar su título, pero sus contenidos se gestionan a través de sus submódulos.</p>' : '');

        const quizToLoad = course.quiz || [];
        this.state.editQuizQuestions = quizToLoad.map(q => ({
            q: q.q,
            options: [...q.options],
            answer: q.answer
        }));
        this.renderQuizEditor();

        // Ocultar pestaña de evaluación si es un módulo padre (no tiene evaluación propia)
        const quizTab = document.querySelector('.modal-tab[onclick*="tab-quiz"]');
        if (quizTab) quizTab.style.display = isParent ? 'none' : 'inline-block';

        document.getElementById('course-modal').style.display = 'flex';
        this.switchModalTab('tab-info', document.querySelector('.modal-tab'));
    },

    // --- CERRAR MODAL ---
    closeModal() {
        document.getElementById('course-modal').style.display = 'none';
        this.state.editingCourseId = null;
        this.state.editQuizQuestions = [];
    },

    // --- CAMBIAR TABS DEL MODAL ---
    switchModalTab(tabId, btn) {
        document.querySelectorAll('.modal-tab-content').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.modal-tab').forEach(el => el.classList.remove('active'));
        document.getElementById(tabId).classList.add('active');
        if (btn) btn.classList.add('active');
    },

    // =============================================
    // EDITOR WYSIWYG - FUNCIONES DE LA BARRA
    // =============================================
    execCmd(command) {
        document.getElementById('edit-content').focus();
        document.execCommand(command, false, null);
    },

    execBlock(tag) {
        document.getElementById('edit-content').focus();
        document.execCommand('formatBlock', false, '<' + tag + '>');
    },

    insertYouTubeVideo() {
        const url = prompt('🎥 Pegue la URL del video de YouTube:\n\nEjemplo: https://www.youtube.com/watch?v=XXXXXXXXX\nO use el botón "Compartir" de YouTube.');
        if (!url) return;

        // Regex ultra-compatible para cualquier URL de YouTube (Normal, Short, Embed, Mobile)
        const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
        const match = url.match(regex);
        const videoId = match ? match[1] : null;

        if (!videoId) {
            alert('❌ No se pudo reconocer la URL. Asegúrese de copiar el enlace completo de la barra de direcciones o del botón "Compartir" de YouTube.');
            return;
        }

        // HTML mejorado con permisos completos para evitar errores de configuración (Error 153)
        const embedHtml = `
            <div class="video-embed" contenteditable="false">
                <iframe 
                    src="https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1" 
                    title="Reproductor de video de YouTube"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    allowfullscreen>
                </iframe>
            </div>
            <p><br></p>`;

        const editor = document.getElementById('edit-content');
        editor.focus();
        document.execCommand('insertHTML', false, embedHtml);
    },

    insertPDFLink() {
        const pdfUrl = prompt('📄 Pegue la URL del archivo PDF:\n\nEjemplo: https://ejemplo.com/documento.pdf');
        if (!pdfUrl) return;
        const pdfName = prompt('Nombre del documento PDF:', 'Documento de referencia');
        if (!pdfName) return;

        const pdfHtml = `<a href="${pdfUrl}" target="_blank" class="pdf-resource" contenteditable="false"><span class="pdf-icon">📄</span><div class="pdf-info"><strong>${pdfName}</strong><span>Haga clic para abrir el PDF ↗</span></div></a><p><br></p>`;

        const editor = document.getElementById('edit-content');
        editor.focus();
        document.execCommand('insertHTML', false, pdfHtml);
    },

    insertImageLink() {
        const imgUrl = prompt('🖼️ Pegue la URL de la imagen:\n\nEjemplo: https://ejemplo.com/imagen.jpg');
        if (!imgUrl) return;

        const imgHtml = `<img src="${imgUrl}" alt="Imagen del módulo" class="editor-image" contenteditable="false"><p><br></p>`;

        const editor = document.getElementById('edit-content');
        editor.focus();
        document.execCommand('insertHTML', false, imgHtml);
    },

    // --- RENDERIZAR EDITOR DE PREGUNTAS ---
    renderQuizEditor() {
        const container = document.getElementById('quiz-editor');
        container.innerHTML = '';

        this.state.editQuizQuestions.forEach((q, qIdx) => {
            let optionsHtml = '';
            q.options.forEach((opt, oIdx) => {
                optionsHtml += `
                    <div class="quiz-option-row">
                        <input type="radio" name="edit-answer-${qIdx}" value="${oIdx}" ${q.answer === oIdx ? 'checked' : ''} 
                            onchange="app.setQuizAnswer(${qIdx}, ${oIdx})">
                        <input type="text" value="${opt}" placeholder="Opción ${oIdx + 1}" 
                            onchange="app.updateQuizOption(${qIdx}, ${oIdx}, this.value)">
                        <label>Correcta</label>
                        ${q.options.length > 2 ? `<button class="remove-question-btn" onclick="app.removeQuizOption(${qIdx}, ${oIdx})" title="Eliminar opción" style="position:static;width:24px;height:24px;font-size:0.9rem;">×</button>` : ''}
                    </div>
                `;
            });

            container.innerHTML += `
                <div class="quiz-question-editor">
                    <button class="remove-question-btn" onclick="app.removeQuizQuestion(${qIdx})" title="Eliminar pregunta">×</button>
                    <h4>Pregunta ${qIdx + 1}</h4>
                    <input type="text" value="${q.q}" placeholder="Escriba la pregunta..." 
                        onchange="app.updateQuizQuestionText(${qIdx}, this.value)">
                    <p style="font-size:0.8rem; color:#888; margin: 5px 0;">Opciones de respuesta (marque la correcta):</p>
                    ${optionsHtml}
                    <button class="add-option-btn" onclick="app.addQuizOption(${qIdx})">+ Agregar opción</button>
                </div>
            `;
        });

        if (this.state.editQuizQuestions.length === 0) {
            container.innerHTML = '<p style="color:#999; text-align:center; padding:20px;">No hay preguntas configuradas. Use el botón inferior para agregar.</p>';
        }
    },

    // --- FUNCIONES DE EDICIÓN DEL QUIZ ---
    updateQuizQuestionText(qIdx, text) {
        this.state.editQuizQuestions[qIdx].q = text;
    },

    updateQuizOption(qIdx, oIdx, text) {
        this.state.editQuizQuestions[qIdx].options[oIdx] = text;
    },

    setQuizAnswer(qIdx, oIdx) {
        this.state.editQuizQuestions[qIdx].answer = oIdx;
    },

    addQuizQuestion() {
        this.state.editQuizQuestions.push({ q: '', options: ['', '', ''], answer: 0 });
        this.renderQuizEditor();
    },

    removeQuizQuestion(qIdx) {
        if (this.state.editQuizQuestions.length <= 1) {
            alert('Debe haber al menos una pregunta en el cuestionario.');
            return;
        }
        if (confirm('¿Está seguro de eliminar esta pregunta?')) {
            this.state.editQuizQuestions.splice(qIdx, 1);
            this.renderQuizEditor();
        }
    },

    addQuizOption(qIdx) {
        if (this.state.editQuizQuestions[qIdx].options.length >= 6) {
            alert('Máximo 6 opciones por pregunta.');
            return;
        }
        this.state.editQuizQuestions[qIdx].options.push('');
        this.renderQuizEditor();
    },

    removeQuizOption(qIdx, oIdx) {
        const q = this.state.editQuizQuestions[qIdx];
        if (q.options.length <= 2) {
            alert('Debe haber al menos 2 opciones de respuesta.');
            return;
        }
        q.options.splice(oIdx, 1);
        // Ajustar la respuesta correcta si es necesario
        if (q.answer >= q.options.length) {
            q.answer = 0;
        }
        this.renderQuizEditor();
    },

    // --- GUARDAR CURSO (NUEVO O EDITADO) ---
    saveCourse() {
        const title = document.getElementById('edit-title').value.trim();
        const duration = document.getElementById('edit-duration').value.trim();
        const content = document.getElementById('edit-content').innerHTML.trim();
        const requiredScore = parseInt(document.getElementById('edit-score').value) || 100;

        // Determinar qué tipo de item estamos editando
        const targetId = this.state.editingCourseId;
        const courseObj = this.getCourseOrSubmodule(targetId);
        const isSub = typeof targetId === 'string' && targetId.includes('-');
        const isParent = courseObj && courseObj.isParent;

        // Validaciones
        if (!title) { alert('El título es obligatorio.'); return; }
        if (!isSub && !isParent && !duration) { alert('La duración es obligatoria.'); return; }

        // Los módulos padres NO requieren contenido ni quiz directamente
        if (!isParent) {
            if (!content || content.length < 10 || content.includes('Escriba aquí el contenido')) {
                alert('El contenido del módulo es obligatorio.');
                return;
            }

            // Validar preguntas
            const quiz = this.state.editQuizQuestions;
            if (quiz.length === 0) {
                alert('Debe agregar al menos una pregunta de evaluación.');
                return;
            }
            for (let i = 0; i < quiz.length; i++) {
                if (!quiz[i].q.trim()) {
                    alert(`La pregunta ${i + 1} está vacía.`);
                    return;
                }
                const emptyOpts = quiz[i].options.filter(o => !o.trim());
                if (emptyOpts.length > 0) {
                    alert(`La pregunta ${i + 1} tiene opciones vacías.`);
                    return;
                }
            }
        }

        const quiz = this.state.editQuizQuestions;

        if (targetId) {
            // EDITAR existente
            if (isSub) {
                const parts = targetId.split('-');
                const pIdStr = parts[0];
                const sId = parts.slice(1).join('-');

                const parent = this.state.courses.find(c => String(c.id) === String(pIdStr));
                if (parent && parent.submodules) {
                    const sub = parent.submodules.find(s => String(s.id) === String(sId));
                    if (sub) {
                        sub.title = title;
                        sub.content = content;
                        sub.requiredScore = requiredScore;
                        sub.quiz = quiz.map(q => ({ q: q.q, options: [...q.options], answer: q.answer }));
                    }
                }
            } else {
                const idx = this.state.courses.findIndex(c => String(c.id) === String(targetId));
                if (idx >= 0) {
                    const existingCourse = this.state.courses[idx];
                    existingCourse.title = title;
                    existingCourse.duration = duration;
                    if (!isParent) {
                        existingCourse.content = content;
                        existingCourse.requiredScore = requiredScore;
                        existingCourse.quiz = quiz.map(q => ({ q: q.q, options: [...q.options], answer: q.answer }));
                    }
                }
            }
            alert('✅ Guardado correctamente.');
        } else {
            // CREAR nuevo curso
            const newCourse = {
                id: Date.now(),
                title,
                duration,
                content,
                requiredScore,
                quiz: quiz.map(q => ({ q: q.q, options: [...q.options], answer: q.answer }))
            };
            this.state.courses.push(newCourse);
            alert('✅ Nuevo módulo creado exitosamente.');
        }

        this.save();
        this.closeModal();
        this.renderAdminCourses();
    },

    // --- ELIMINAR CURSO ---
    deleteCourse(courseId) {
        if (!confirm('⚠️ ¿Está seguro de eliminar este módulo? Esta acción no se puede deshacer.')) return;
        this.state.courses = this.state.courses.filter(c => String(c.id) !== String(courseId));
        // También eliminar enrollments asociados
        this.state.enrollments = this.state.enrollments.filter(e => String(e.courseId) !== String(courseId));
        this.save();
        this.renderAdminCourses();
        alert('Módulo eliminado correctamente.');
    },

    renderAdminUsers() {
        const tbody = document.getElementById('admin-users-table');
        tbody.innerHTML = '';

        const standardUsers = this.state.users.filter(u => u.role === 'user');

        if (standardUsers.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No hay personal registrado en el sistema.</td></tr>';
        }

        standardUsers.forEach(u => {
            const userEnrols = this.state.enrollments.filter(e => e.userId === u.id);
            const userApprs = userEnrols.filter(e => e.passed).length;

            // Calcular Nota Promedio
            let avgScore = 0;
            const totalUnits = this.getTotalEvalUnits();
            if (userEnrols.length > 0) {
                const totalScore = userEnrols.reduce((sum, e) => sum + (e.score || 0), 0);
                avgScore = Math.round(totalScore / totalUnits);
            }

            const progressColor = userApprs === totalUnits ? '#2e7d32' : (userApprs > 0 ? '#ff9800' : '#444');
            const scoreColor = avgScore >= 80 ? '#2e7d32' : (avgScore >= 60 ? '#ff9800' : '#d32f2f');

            tbody.innerHTML += `
    <tr>
                    <td>${u.doc}</td>
                    <td><strong>${u.name}</strong></td>
                    <td>${u.cargo}</td>
                    <td>${u.servicio}</td>
                    <td style="color:${progressColor}; font-weight:bold;">${userApprs} de ${totalUnits}</td>
                    <td style="color:${scoreColor}; font-weight:bold;">${avgScore}%</td>
                </tr>
    `;
        });
    },

    exportUsersExcel() {
        const standardUsers = this.state.users.filter(u => u.role === 'user');
        if (standardUsers.length === 0) {
            alert('No hay usuarios registrados para exportar.');
            return;
        }

        let csv = 'Documento,Nombre,Cargo,Servicio,Email,Módulos Aprobados,Nota Promedio,Fecha Registro\n';
        standardUsers.forEach(u => {
            const userEnrols = this.state.enrollments.filter(e => e.userId === u.id);
            const userApprs = userEnrols.filter(e => e.passed).length;

            let avgScore = 0;
            const totalUnits = this.getTotalEvalUnits();
            if (userEnrols.length > 0) {
                const totalScore = userEnrols.reduce((sum, e) => sum + (e.score || 0), 0);
                avgScore = Math.round(totalScore / totalUnits);
            }

            const regDate = u.registeredAt ? new Date(u.registeredAt).toLocaleDateString() : 'N/A';
            csv += `"${u.doc}","${u.name}","${u.cargo}","${u.servicio}","${u.email || ''}","${userApprs} de ${this.state.courses.length}","${avgScore}%","${regDate}"\n`;
        });

        const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Reporte_Usuarios_PPSS_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    }
};

// --- INICIALIZACIÓN ---
window.app = app;
document.addEventListener('DOMContentLoaded', () => { app.init(); });
