'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Brain, MessageCircle, Hand, Star, ClipboardList, BookOpen, 
  Lightbulb, Zap, Heart, Users, Award, CheckCircle, ArrowRight,
  ChevronLeft, ChevronRight, X, Play, Phone, MapPin, Clock,
  Share2, Link, Menu, Shield, TrendingUp, Microscope,
  Activity, Target, Eye, Smile, Globe, ChevronDown, Mail, Sparkles,
  Headphones, Calendar, Bot, ChevronUp, Send, User, Moon, Sun
} from 'lucide-react';

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────
const PHONE = '51982349479';
const PHONE_DISPLAY = '+51 982 349 479';

const SERVICES = [
  { id:1,icon:Brain,color:'#4F8CFF',bg:'#EFF6FF',name:'Psicología Infantil',short:'Apoyo emocional y conductual para el bienestar integral de tu hijo.',description:'La psicología infantil es una rama especializada que se enfoca en el desarrollo emocional, cognitivo y social de los niños desde el nacimiento hasta la adolescencia.',beneficios:['Mejora la autoestima y confianza','Reduce la ansiedad y el estrés','Fortalece las habilidades sociales','Mejora el rendimiento académico'],frecuencia:'1-2 sesiones por semana',duracion:'45-60 minutos por sesión',objetivos:'Promover el bienestar emocional, desarrollar habilidades de afrontamiento y mejorar la calidad de vida del niño y su familia.',casos:'Ansiedad, depresión infantil, problemas de conducta, dificultades en las relaciones sociales, traumas, duelo.'},
  { id:2,icon:MessageCircle,color:'#7ED7C1',bg:'#F0FDF9',name:'Terapia de Lenguaje',short:'Desarrollamos las habilidades comunicativas de forma integral y efectiva.',description:'Evaluación y tratamiento de trastornos del habla, lenguaje y comunicación en niños, mejorando su capacidad de expresión y comprensión.',beneficios:['Mejora la pronunciación y fluidez','Amplía el vocabulario','Facilita la comunicación social','Apoya el aprendizaje de la lectura'],frecuencia:'2-3 sesiones por semana',duracion:'45 minutos por sesión',objetivos:'Desarrollar habilidades comunicativas efectivas que permitan al niño expresarse con claridad y comprender el lenguaje en su entorno.',casos:'Retraso del lenguaje, dislalia, tartamudez, mutismo selectivo, trastorno específico del lenguaje.'},
  { id:3,icon:Hand,color:'#FFC857',bg:'#FFFBEB',name:'Terapia Ocupacional',short:'Potenciamos la independencia y funcionalidad en actividades diarias.',description:'Ayudamos a los niños a desarrollar, recuperar y mantener las habilidades necesarias para las actividades cotidianas, escolares y de juego.',beneficios:['Mejora la motricidad fina y gruesa','Aumenta la independencia','Facilita la integración escolar','Mejora la coordinación'],frecuencia:'1-2 sesiones por semana',duracion:'50-60 minutos por sesión',objetivos:'Maximizar la independencia funcional del niño en todas las áreas de su vida diaria, incluyendo autocuidado, juego y participación escolar.',casos:'Dificultades en escritura, problemas de coordinación, retrasos en desarrollo motor, dificultades de autoregulación.'},
  { id:4,icon:Star,color:'#4F8CFF',bg:'#EFF6FF',name:'Estimulación Temprana',short:'Potenciamos el desarrollo cerebral en los primeros años de vida.',description:'Programa especializado diseñado para estimular las áreas cognitiva, motora, social y emocional en bebés y niños pequeños (0-6 años).',beneficios:['Potencia el desarrollo cerebral','Previene retrasos del desarrollo','Mejora habilidades cognitivas','Fortalece el vínculo familiar'],frecuencia:'2-3 sesiones por semana',duracion:'45 minutos por sesión',objetivos:'Aprovechar la plasticidad cerebral en los primeros años para maximizar el potencial de desarrollo del niño.',casos:'Bebés de 0 a 6 años, niños con riesgo de retraso del desarrollo, prematuros, niños con síndrome de Down.'},
  { id:5,icon:ClipboardList,color:'#7ED7C1',bg:'#F0FDF9',name:'Evaluación Psicológica',short:'Diagnósticos precisos con herramientas de última generación.',description:'Evaluación integral del desarrollo cognitivo, emocional, conductual y social mediante pruebas estandarizadas y observación clínica.',beneficios:['Diagnóstico preciso y certero','Plan de intervención personalizado','Informes detallados para colegios','Seguimiento del progreso'],frecuencia:'Proceso de 2-3 sesiones',duracion:'60-90 minutos por sesión',objetivos:'Obtener un perfil completo de las fortalezas y áreas de mejora del niño para diseñar la intervención más efectiva.',casos:'Sospecha de TDAH, TEA, dificultades de aprendizaje, problemas de conducta, evaluación de inteligencia.'},
  { id:6,icon:BookOpen,color:'#FFC857',bg:'#FFFBEB',name:'Terapia de Aprendizaje',short:'Superamos las dificultades académicas con métodos innovadores.',description:'Intervención especializada para niños con dificultades en lectura, escritura, matemáticas y otros procesos académicos.',beneficios:['Mejora el rendimiento escolar','Desarrolla estrategias de estudio','Aumenta la motivación','Supera dislexia y discalculia'],frecuencia:'2-3 sesiones por semana',duracion:'50 minutos por sesión',objetivos:'Desarrollar las habilidades académicas necesarias y estrategias de aprendizaje que permitan al niño alcanzar su potencial escolar.',casos:'Dislexia, discalculia, TDAH con impacto escolar, bajo rendimiento académico, dificultades de comprensión lectora.'},
  { id:7,icon:Lightbulb,color:'#4F8CFF',bg:'#EFF6FF',name:'Modificación de Conducta',short:'Transformamos patrones conductuales hacia comportamientos positivos.',description:'Técnicas basadas en evidencia para modificar conductas problemáticas y establecer comportamientos adaptativos en niños.',beneficios:['Reduce conductas disruptivas','Establece rutinas saludables','Mejora el autocontrol','Fortalece habilidades sociales'],frecuencia:'1-2 sesiones por semana',duracion:'50 minutos por sesión',objetivos:'Reemplazar conductas problemáticas por comportamientos adaptativos mediante técnicas conductuales probadas científicamente.',casos:'Berrinches intensos, agresividad, oposicionismo, conductas autolesivas, problemas de sueño, alimentación.'},
  { id:8,icon:Zap,color:'#7ED7C1',bg:'#F0FDF9',name:'TDAH',short:'Atención especializada para niños con déficit de atención e hiperactividad.',description:'Programa integral para el manejo del Trastorno por Déficit de Atención e Hiperactividad, combinando terapia cognitivo-conductual, estrategias de regulación y apoyo familiar.',beneficios:['Mejora la atención y concentración','Reduce la impulsividad','Estrategias para el colegio','Orientación para padres y docentes'],frecuencia:'2 sesiones por semana',duracion:'50-60 minutos por sesión',objetivos:'Desarrollar habilidades de autorregulación, atención y control de impulsos para mejorar el funcionamiento en casa y en el colegio.',casos:'TDAH tipo inatento, hiperactivo-impulsivo y combinado en niños de 4 a 14 años.'},
  { id:9,icon:Heart,color:'#FFC857',bg:'#FFFBEB',name:'TEA (Autismo)',short:'Intervención temprana e integral para niños en el espectro autista.',description:'Programa especializado para niños con Trastorno del Espectro Autista que integra ABA, TEACCH y otras metodologías basadas en evidencia.',beneficios:['Mejora la comunicación social','Reduce conductas restrictivas','Aumenta la independencia','Integración familiar y escolar'],frecuencia:'3-5 sesiones por semana',duracion:'60 minutos por sesión',objetivos:'Maximizar el potencial de desarrollo, mejorar las habilidades de comunicación y participación social, y aumentar la calidad de vida.',casos:'Niños con diagnóstico de TEA (niveles 1, 2 y 3) de 18 meses a 14 años.'},
  { id:10,icon:Activity,color:'#4F8CFF',bg:'#EFF6FF',name:'Integración Sensorial',short:'Ayudamos al cerebro a procesar la información sensorial de forma efectiva.',description:'Terapia especializada para niños con dificultades en el procesamiento sensorial, que afecta su comportamiento, aprendizaje y participación diaria.',beneficios:['Mejora el procesamiento sensorial','Reduce la hipersensibilidad','Mejora la regulación emocional','Favorece el aprendizaje'],frecuencia:'2 sesiones por semana',duracion:'50-60 minutos por sesión',objetivos:'Ayudar al sistema nervioso a organizar e interpretar la información sensorial para mejorar la respuesta adaptativa del niño.',casos:'Hipersensibilidad sensorial, búsqueda sensorial, dificultades de coordinación, problemas de regulación con TEA y TDAH.'},
  { id:11,icon:Users,color:'#7ED7C1',bg:'#F0FDF9',name:'Escuela para Padres',short:'Padres más seguros, niños más felices y familias más unidas.',description:'Programa estructurado que brinda a los padres herramientas, estrategias y conocimientos para acompañar el desarrollo de sus hijos de forma efectiva.',beneficios:['Técnicas de crianza positiva','Manejo de conductas difíciles','Comunicación efectiva','Red de apoyo entre familias'],frecuencia:'1 sesión semanal',duracion:'90 minutos por sesión',objetivos:'Empoderar a los padres con herramientas prácticas para mejorar la relación con sus hijos y manejar desafíos de crianza con mayor confianza.',casos:'Padres de niños con TDAH, TEA, problemas de conducta, o que desean fortalecer sus habilidades de crianza.'},
];

const STATS = [
  { value:5000,suffix:'+',label:'Familias Atendidas',icon:Users },
  { value:98,suffix:'%',label:'Satisfacción',icon:Star },
  { value:15,suffix:'+',label:'Especialistas',icon:Award },
  { value:10,suffix:'+',label:'Años de Experiencia',icon:Shield },
];

const TEAM = [
  { name:'Dra. María Fernández',role:'Psicóloga Clínica Infantil',exp:'12 años',cert:'CMP 45821',color:'#4F8CFF',initials:'MF' },
  { name:'Lic. Carlos Mendoza',role:'Terapeuta de Lenguaje',exp:'8 años',cert:'CMP 52301',color:'#7ED7C1',initials:'CM' },
  { name:'Lic. Ana Rojas',role:'Terapeuta Ocupacional',exp:'10 años',cert:'CMP 48932',color:'#FFC857',initials:'AR' },
  { name:'Dra. Lucía Torres',role:'Neuropsicóloga Infantil',exp:'15 años',cert:'CMP 41203',color:'#4F8CFF',initials:'LT' },
];

const TESTIMONIOS = [
  { name:'Patricia Quispe',text:'Mi hijo llegó sin hablar a los 3 años. Después de 8 meses con NeuroKids, hoy es un niño que expresa todo lo que siente. El equipo es increíble.',rating:5,role:'Mamá de Sebastián, 4 años' },
  { name:'Roberto Mamani',text:'El diagnóstico de TDAH de mi hijo nos asustó mucho. NeuroKids nos dio las herramientas para entenderlo y apoyarlo. Hoy tiene las mejores notas de su clase.',rating:5,role:'Papá de Diego, 9 años' },
  { name:'Carmen Flores',text:'Llevamos a nuestra hija con TEA cuando tenía 2 años. El trabajo del equipo ha sido transformador. Cada pequeño logro es una celebración enorme para nosotros.',rating:5,role:'Mamá de Valeria, 5 años' },
  { name:'Jorge Condori',text:'La Escuela para Padres cambió nuestra dinámica familiar. Ahora tenemos mejores herramientas para acompañar a nuestros hijos y la relación con ellos es mucho más fluida.',rating:5,role:'Padre de familia, Moquegua' },
  { name:'Rosa Apaza',text:'El equipo de NeuroKids es altamente profesional. Mi hijo mejoró notablemente su escritura y concentración. Lo recomiendo con los ojos cerrados a todas las familias.',rating:5,role:'Mamá de Adrián, 7 años' },
];

const PROCESO = [
  { step:1,title:'Reserva tu cita',desc:'Contáctanos por WhatsApp o llena el formulario. Te responderemos en menos de 2 horas.',icon:Phone,color:'#4F8CFF' },
  { step:2,title:'Evaluación inicial',desc:'Entrevista con el especialista y evaluación completa del niño para conocer sus necesidades.',icon:Eye,color:'#7ED7C1' },
  { step:3,title:'Diagnóstico integral',desc:'Análisis de resultados y elaboración de un diagnóstico preciso y detallado.',icon:Microscope,color:'#FFC857' },
  { step:4,title:'Plan terapéutico',desc:'Diseño de un plan de tratamiento personalizado con objetivos claros y medibles.',icon:Target,color:'#4F8CFF' },
  { step:5,title:'Terapia y seguimiento',desc:'Sesiones especializadas con monitoreo continuo del progreso y ajustes periódicos.',icon:TrendingUp,color:'#7ED7C1' },
  { step:6,title:'Resultados',desc:'Evaluamos los logros alcanzados y establecemos el plan de mantenimiento o cierre.',icon:Smile,color:'#FFC857' },
];

const BLOG_POSTS = [
  {
    cat:'TDAH', color:'#4F8CFF', date:'10 Jun 2025', read:'5 min',
    title:'10 señales de alerta del TDAH en niños en edad escolar',
    excerpt:'El TDAH afecta la atención, el control de impulsos y la regulación emocional. Conoce las señales clave para actuar a tiempo.',
    tags:['Concentración','Hiperactividad','Colegio'],
    highlights:[
      'Se distrae con facilidad y no termina las tareas',
      'Habla impulsivamente antes de que terminen la pregunta',
      'Tiene dificultades para respetar turnos y normas',
      'Mueve manos o pies constantemente, no puede estar quieto',
      'Pierde objetos con frecuencia: mochila, útiles, juguetes',
      'Notas frecuentes del profesor por comportamiento en clase',
    ],
    fact:'El TDAH se diagnostica en promedio a los 7 años. La detección temprana permite intervenir antes de que afecte la autoestima y el rendimiento escolar.',
    source:'Academia Americana de Pediatría y Child Mind Institute',
  },
  {
    cat:'Autismo', color:'#7ED7C1', date:'5 Jun 2025', read:'7 min',
    title:'Intervención temprana en TEA: por qué los primeros años son cruciales',
    excerpt:'La neuroplasticidad del cerebro infantil hace que los primeros 3 años sean la ventana de oportunidad más valiosa para el desarrollo.',
    tags:['TEA','Neuroplasticidad','ABA'],
    highlights:[
      'El cerebro es más moldeable antes de los 3 años',
      'Niños con 20+ horas de terapia ABA muestran avances significativos',
      'El modelo Denver mejora comunicación y cognición desde los 18 meses',
      'La intervención puede reducir o eliminar síntomas en casos leves',
      'El rol de la familia es el factor más determinante del progreso',
      'Diagnóstico posible desde los 12 meses en familias de alto riesgo',
    ],
    fact:'Estudios con el Modelo Denver muestran normalización de patrones cerebrales en niños de 18-30 meses que recibieron intervención intensiva temprana.',
    source:'Revista Chilena de Pediatría y ABA Centers of New Jersey',
  },
  {
    cat:'Crianza', color:'#FFC857', date:'1 Jun 2025', read:'6 min',
    title:'Crianza positiva: cómo establecer límites con amor y firmeza',
    excerpt:'Los límites no son castigos: son el andamiaje que los niños necesitan para sentirse seguros y aprender a regularse emocionalmente.',
    tags:['Límites','Disciplina','Vínculo'],
    highlights:[
      'Modelado parental: los niños aprenden observando cómo manejas tus emociones',
      'Los límites deben ser consistentes, claros y explicados con calma',
      'Validar la emoción no significa ceder ante la conducta',
      'Establece rutinas predecibles: reducen la ansiedad y los conflictos',
      'Usa consecuencias lógicas, no castigos arbitrarios',
      'Elogia los esfuerzos, no solo los resultados',
    ],
    fact:'Firmeza y amor son complementarios: los niños necesitan ambos para desarrollar autocontrol y seguridad emocional.',
    source:'Child Mind Institute y Psicología Cognitivo Conductual',
  },
  {
    cat:'Lenguaje', color:'#4F8CFF', date:'28 May 2025', read:'4 min',
    title:'Mi hijo de 2 años no habla: ¿cuándo debo preocuparme?',
    excerpt:'A los 2 años un niño debería tener entre 50 y 100 palabras y combinar dos palabras. Te explicamos qué es normal y cuándo consultar.',
    tags:['Retraso','Habla','Logopedia'],
    highlights:[
      'A los 18 meses: al menos 10 palabras con significado',
      'A los 24 meses: 50-100 palabras y frases de dos palabras',
      'Señal de alarma: no señala, no mira a los ojos, no imita',
      'Las pantallas no enseñan lenguaje: el habla se aprende en interacción',
      'La audición debe descartarse primero: otitis frecuente en niños',
      'La intervención logopédica antes de los 3 años mejora el pronóstico',
    ],
    fact:'Según la Mayo Clinic, intervenir a tiempo en el retraso del lenguaje puede cambiar drásticamente el pronóstico escolar y social del niño.',
    source:'KidsHealth Nemours, MedlinePlus y Logopedia y Más',
  },
  {
    cat:'Conducta', color:'#7ED7C1', date:'22 May 2025', read:'5 min',
    title:'Berrinches extremos: qué hay detrás y cómo manejarlos',
    excerpt:'Los berrinches no son manipulación: son la respuesta de un niño que siente una emoción enorme sin tener herramientas para manejarla.',
    tags:['Emociones','Regulación','Conducta'],
    highlights:[
      'Son normales hasta los 4-5 años; después pueden indicar algo más',
      'El cansancio y el hambre son los principales desencadenantes',
      'Gritar o ceder en el pico del berrinche empeora la situación',
      'Mantén la calma: tú eres la corteza prefrontal externa de tu hijo',
      'Si persisten a los 6-7 años puede haber TDAH, ansiedad o TDDEA',
      'La terapia cognitivo-conductual es el tratamiento más efectivo',
    ],
    fact:'El berrinche no es maldad: es la señal de que tu hijo aún no tiene las herramientas emocionales que necesita. Con apoyo, aprenderá a regularlas.',
    source:'Child Mind Institute y Ceepal Psicología',
  },
  {
    cat:'Psicología', color:'#FFC857', date:'18 May 2025', read:'6 min',
    title:'Ansiedad infantil: señales que los padres no deben ignorar',
    excerpt:'La ansiedad es la condición de salud mental más frecuente en la infancia. El problema: es invisible y se confunde con timidez o mal comportamiento.',
    tags:['Ansiedad','Miedos','Salud Mental'],
    highlights:[
      'Dolores de estómago o cabeza frecuentes sin causa médica',
      'Dificultad para separarse de los padres más allá de lo esperado',
      'Evita fiestas, colegio o actividades que antes disfrutaba',
      'Pregunta repetidamente si algo malo va a pasar',
      'Problemas para dormir solo o pesadillas frecuentes',
      'Irritabilidad o berrinches cuando se siente abrumado',
    ],
    fact:'Cerca del 32% de los adolescentes padece un trastorno de ansiedad. La detección temprana en la infancia es clave para prevenirlo.',
    source:'Child Mind Institute, Banner Health y HelpGuide',
  },
];

// BOT knowledge base
const BOT_KB: Record<string, string> = {
  hola: '¡Hola! 👋 Soy el asistente virtual de NeuroKids. Estoy aquí para ayudarte con información sobre nuestros servicios. ¿En qué puedo orientarte?',
  buenos: '¡Buenos días/tardes! 😊 Bienvenido a NeuroKids. ¿En qué puedo ayudarte hoy?',
  servicios: 'En NeuroKids ofrecemos:\n\n🧠 Psicología Infantil\n💬 Terapia de Lenguaje\n🤲 Terapia Ocupacional\n⭐ Estimulación Temprana\n📋 Evaluación Psicológica\n📚 Terapia de Aprendizaje\n⚡ TDAH\n❤️ TEA (Autismo)\n🔄 Integración Sensorial\n👨‍👩‍👧 Escuela para Padres\n\n¿Quieres saber más sobre alguno?',
  tdah: 'El TDAH (Trastorno por Déficit de Atención e Hiperactividad) es una de nuestras especialidades. Ofrecemos terapia cognitivo-conductual, estrategias de regulación y apoyo familiar. Las sesiones son 2 veces por semana, 50-60 min. ¿Deseas agendar una evaluación?',
  autismo: 'Para el TEA (Autismo) aplicamos métodos basados en evidencia como ABA y TEACCH. Trabajamos con niños desde 18 meses. La intervención temprana hace una gran diferencia. ¿Te gustaría más información?',
  tea: 'Para el TEA (Autismo) aplicamos métodos basados en evidencia como ABA y TEACCH. Trabajamos con niños desde 18 meses. La intervención temprana hace una gran diferencia. ¿Te gustaría más información?',
  lenguaje: 'La Terapia de Lenguaje ayuda con retraso del habla, dislalia, tartamudez y comunicación. Nuestros terapeutas son especialistas certificados. Sesiones de 45 min, 2-3 veces por semana.',
  horario: 'Nuestro horario de atención es:\n\n📅 Lunes a Viernes: 8:00 AM – 6:00 PM\n📅 Sábados: 8:00 AM – 1:00 PM\n\nPuedes agendar tu cita por WhatsApp o usando nuestro sistema de citas.',
  cita: 'Puedes agendar tu cita de estas formas:\n\n📱 WhatsApp: +51 982 349 479\n📅 Sistema de citas online (botón "Agendar cita")\n\nTe responderemos en menos de 2 horas.',
  precio: 'Para información sobre tarifas y planes de pago, te recomendamos contactar directamente con nuestro equipo. Cada caso es evaluado de manera personalizada. ¿Deseas que te conectemos con un especialista?',
  ubicacion: 'Estamos ubicados en Moquegua, Perú. Para la dirección exacta y cómo llegar, contáctanos por WhatsApp al +51 982 349 479.',
  gracias: '¡De nada! 😊 Estamos aquí para ayudarte. Si tienes más preguntas, no dudes en consultarme. ¡El equipo de NeuroKids está listo para apoyarte!',
};

// ─────────────────────────────────────────────
// HOOKS
// ─────────────────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    obs.observe(el); return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function useCounter(target: number, inView: boolean, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0; const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

// ─────────────────────────────────────────────
// DARK MODE
// ─────────────────────────────────────────────
function useDarkMode() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('nk-theme', next ? 'dark' : 'light'); } catch {}
  };
  return { dark, toggle };
}

// ─────────────────────────────────────────────
// FLOATING CONTACT BUTTON
// ─────────────────────────────────────────────
function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {/* Sub-buttons */}
        {open && (
          <div className="flex flex-col items-end gap-3" style={{animation:'fadeSlideUp 0.3s ease'}}>
            <style>{`@keyframes fadeSlideUp { from { opacity:0; transform:translateY(15px); } to { opacity:1; transform:translateY(0); } }`}</style>

            {/* 4 - Agendar cita */}
            <div className="flex items-center gap-3">
              <span className="glass px-3 py-1.5 rounded-xl text-sm font-semibold text-slate-700 shadow-md whitespace-nowrap" style={{border:'1px solid rgba(79,140,255,0.2)'}}>Agendar cita</span>
              <button onClick={() => { setShowCalendar(true); setOpen(false); }}
                className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-200 hover:scale-110"
                style={{background:'linear-gradient(135deg,#4F8CFF,#3d6fd4)'}}>
                <Calendar className="w-6 h-6" />
              </button>
            </div>

            {/* 3 - ChatBot */}
            <div className="flex items-center gap-3">
              <span className="glass px-3 py-1.5 rounded-xl text-sm font-semibold text-slate-700 shadow-md whitespace-nowrap" style={{border:'1px solid rgba(79,140,255,0.2)'}}>Chat con asistente</span>
              <button onClick={() => { setShowChat(true); setOpen(false); }}
                className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-200 hover:scale-110"
                style={{background:'linear-gradient(135deg,#7ED7C1,#5bc4ae)'}}>
                <Bot className="w-6 h-6" />
              </button>
            </div>

            {/* 2 - Llamar */}
            <div className="flex items-center gap-3">
              <span className="glass px-3 py-1.5 rounded-xl text-sm font-semibold text-slate-700 shadow-md whitespace-nowrap" style={{border:'1px solid rgba(79,140,255,0.2)'}}>Llamar ahora</span>
              <a href={`tel:+${PHONE}`}
                className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-200 hover:scale-110"
                style={{background:'linear-gradient(135deg,#FFC857,#e6a820)'}}>
                <Phone className="w-6 h-6" />
              </a>
            </div>

            {/* 1 - WhatsApp */}
            <div className="flex items-center gap-3">
              <span className="glass px-3 py-1.5 rounded-xl text-sm font-semibold text-slate-700 shadow-md whitespace-nowrap" style={{border:'1px solid rgba(79,140,255,0.2)'}}>WhatsApp</span>
              <a href={`https://wa.me/${PHONE}?text=Hola,%20deseo%20información%20sobre%20NeuroKids`} target="_blank" rel="noopener noreferrer"
                className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-200 hover:scale-110"
                style={{background:'linear-gradient(135deg,#25D366,#1eab52)'}}>
                <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white" xmlns="http://www.w3.org/2000/svg"><path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.64 4.64 1.84 6.64L2.667 29.333l6.907-1.813A13.267 13.267 0 0 0 16.004 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.004 2.667zm0 24A10.613 10.613 0 0 1 10.4 25.04l-.373-.227-3.893 1.013 1.04-3.787-.24-.387A10.587 10.587 0 0 1 5.333 16c0-5.88 4.787-10.667 10.667-10.667S26.667 10.12 26.667 16 21.88 26.667 16 26.667zm5.84-7.987c-.32-.16-1.893-.933-2.187-1.04-.293-.107-.507-.16-.72.16-.213.32-.827 1.04-.987 1.227-.16.213-.333.24-.64.08-.32-.16-1.347-.493-2.56-1.573-.947-.84-1.587-1.88-1.774-2.2-.186-.32-.02-.493.14-.653.147-.147.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.987-2.373-.253-.613-.52-.533-.72-.547-.186-.013-.4-.013-.613-.013-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667s1.147 3.093 1.307 3.307c.16.213 2.253 3.44 5.453 4.827.76.333 1.36.533 1.827.68.76.24 1.453.213 2 .133.613-.093 1.893-.773 2.16-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.613-.373z"/></svg>
              </a>
            </div>
          </div>
        )}

        {/* Main FAB */}
        <button onClick={() => setOpen(o => !o)}
          className="w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 hover:scale-110"
          style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)',boxShadow:'0 8px 30px rgba(79,140,255,0.4)'}}>
          {open ? <ChevronDown className="w-7 h-7" /> : <Headphones className="w-7 h-7" />}
        </button>
        {!open && <span className="text-xs text-slate-500 font-medium -mt-1">Contáctanos</span>}
      </div>

      {showChat && <ChatBot onClose={() => setShowChat(false)} />}
      {showCalendar && <AppointmentCalendar onClose={() => setShowCalendar(false)} />}
    </>
  );
}

// ─────────────────────────────────────────────
// CHATBOT
// ─────────────────────────────────────────────
interface ChatMsg { role: 'user' | 'bot'; text: string; }

const FAQ_CATEGORIES = [
  {
    label: '🧠 Servicios',
    icon: '🧠',
    questions: [
      { q: '¿Qué servicios ofrece NeuroKids?', key: 'servicios' },
      { q: '¿Atienden niños con autismo (TEA)?', key: 'autismo' },
      { q: '¿Tienen terapia para TDAH?', key: 'tdah' },
      { q: '¿Qué es la terapia de lenguaje?', key: 'lenguaje' },
      { q: '¿Qué es la estimulación temprana?', key: 'estimulacion' },
      { q: '¿Qué es la integración sensorial?', key: 'sensorial' },
    ],
  },
  {
    label: '📅 Citas y horarios',
    icon: '📅',
    questions: [
      { q: '¿Cómo puedo agendar una cita?', key: 'cita' },
      { q: '¿Cuál es el horario de atención?', key: 'horario' },
      { q: '¿Cuánto dura cada sesión?', key: 'duracion' },
      { q: '¿Con qué frecuencia son las sesiones?', key: 'frecuencia' },
    ],
  },
  {
    label: '👨‍👩‍👧 Para padres',
    icon: '👨‍👩‍👧',
    questions: [
      { q: '¿Qué es la Escuela para Padres?', key: 'escuela' },
      { q: '¿Cómo sé si mi hijo necesita terapia?', key: 'necesita' },
      { q: '¿A partir de qué edad atienden?', key: 'edad' },
      { q: '¿Dónde están ubicados?', key: 'ubicacion' },
    ],
  },
  {
    label: '💰 Tarifas y proceso',
    icon: '💰',
    questions: [
      { q: '¿Cuáles son los precios?', key: 'precio' },
      { q: '¿Cómo es el proceso de evaluación?', key: 'evaluacion' },
      { q: '¿Emiten informes para el colegio?', key: 'informes' },
    ],
  },
];

// Extended KB with all FAQ answers
const FAQ_KB: Record<string, string> = {
  servicios: 'En NeuroKids ofrecemos 11 especialidades:\n\n🧠 Psicología Infantil\n💬 Terapia de Lenguaje\n🤲 Terapia Ocupacional\n⭐ Estimulación Temprana\n📋 Evaluación Psicológica\n📚 Terapia de Aprendizaje\n💡 Modificación de Conducta\n⚡ TDAH\n❤️ TEA (Autismo)\n🔄 Integración Sensorial\n👨‍👩‍👧 Escuela para Padres\n\n¿Quieres más detalle sobre alguno?',
  autismo: 'Sí, el TEA es una de nuestras especialidades. Aplicamos métodos basados en evidencia como ABA y TEACCH. Trabajamos con niños desde los 18 meses.\n\nLa intervención temprana antes de los 3 años marca una diferencia enorme en el desarrollo. ¿Deseas agendar una evaluación?',
  tdah: 'Sí, atendemos TDAH con un programa integral que combina:\n\n✅ Terapia cognitivo-conductual\n✅ Estrategias de autorregulación\n✅ Apoyo y orientación para padres\n✅ Coordinación con docentes\n\nSesiones 2 veces/semana, 50-60 minutos. ¿Te gustaría una evaluación inicial?',
  lenguaje: 'La Terapia de Lenguaje ayuda a niños con:\n\n• Retraso en el habla\n• Dislalia (mala pronunciación)\n• Tartamudez\n• Comprensión del lenguaje\n• Comunicación social\n\nSesiones de 45 min, 2-3 veces/semana. La intervención antes de los 3 años mejora mucho el pronóstico.',
  estimulacion: 'La Estimulación Temprana es un programa para niños de 0 a 6 años que potencia el desarrollo cerebral aprovechando la plasticidad neuronal.\n\nTrabajamos áreas cognitiva, motora, social y emocional. Ideal para bebés, prematuros y niños con riesgo de retraso. 📌 Sesiones de 45 min, 2-3 veces/semana.',
  sensorial: 'La Integración Sensorial ayuda a niños cuyo cerebro tiene dificultades procesando información sensorial (tacto, movimiento, sonido, etc.).\n\nEs frecuente en niños con TEA o TDAH. Los síntomas incluyen: hipersensibilidad, problemas de coordinación, dificultad para regularse emocionalmente.',
  cita: 'Puedes agendar tu cita de 3 formas:\n\n📱 WhatsApp: +51 982 349 479\n📅 Botón "Agendar cita" en el chat\n📞 Llamando al +51 982 349 479\n\n⏱ Te respondemos en menos de 2 horas.',
  horario: 'Nuestros horarios de atención son:\n\n📅 Lunes a Viernes: 8:00 AM – 6:00 PM\n(Almuerzo: 12:00 – 1:00 PM)\n📅 Sábados: 8:00 AM – 1:00 PM\n\n¿Quieres que te ayude a agendar?',
  duracion: 'La duración varía según el servicio:\n\n• Psicología Infantil: 45-60 min\n• Terapia de Lenguaje: 45 min\n• Terapia Ocupacional: 50-60 min\n• TEA: 60 min\n• Escuela para Padres: 90 min',
  frecuencia: 'La frecuencia depende del servicio y las necesidades del niño:\n\n• Estimulación temprana: 2-3x/semana\n• Lenguaje: 2-3x/semana\n• TDAH/Psicología: 1-2x/semana\n• TEA: 3-5x/semana\n• Escuela Padres: 1x/semana',
  escuela: 'La Escuela para Padres es un programa de 3 a 6 meses con sesiones semanales de 90 minutos donde aprenderás:\n\n✅ Técnicas de crianza positiva\n✅ Manejo de conductas difíciles\n✅ Comunicación efectiva con tu hijo\n✅ Establecimiento de límites y rutinas\n\nEmpoderar a los padres es parte fundamental de la terapia.',
  necesita: 'Señales de que tu hijo podría beneficiarse de una evaluación:\n\n🔴 No habla o su lenguaje es limitado para su edad\n🔴 Dificultades para relacionarse con otros niños\n🔴 Problemas de conducta frecuentes o intensos\n🔴 Bajo rendimiento escolar sin causa aparente\n🔴 Mucha ansiedad, miedos o tristeza\n🔴 Dificultades de atención o hiperactividad\n\nUna evaluación temprana siempre es la mejor decisión. 💙',
  edad: 'Atendemos desde los 0 años (estimulación temprana en bebés) hasta los 14 años de edad.\n\nPara bebés de 0-2 años: Estimulación Temprana\nPara niños de 1.5-4 años: TEA, lenguaje, conducta\nPara niños de 4-14 años: todos los servicios',
  ubicacion: 'Estamos ubicados en Moquegua, Perú.\n\n📍 Dirección exacta: contáctanos por WhatsApp y te enviamos la ubicación de Google Maps.\n\n📞 +51 982 349 479',
  precio: 'Las tarifas varían según el servicio y el plan elegido. Para información específica sobre precios y opciones de pago, contáctanos directamente:\n\n📱 WhatsApp: +51 982 349 479\n\nTe asesoramos sin compromiso. 😊',
  evaluacion: 'El proceso de evaluación consta de 2-3 sesiones donde:\n\n1️⃣ Entrevista con los padres\n2️⃣ Evaluación directa del niño\n3️⃣ Análisis de resultados\n4️⃣ Entrega de informe y diagnóstico\n5️⃣ Plan terapéutico personalizado',
  informes: 'Sí, emitimos informes profesionales que incluyen:\n\n📄 Diagnóstico clínico detallado\n📄 Perfil de fortalezas y áreas de mejora\n📄 Recomendaciones para el colegio\n📄 Plan de intervención\n\nEstos informes son aceptados en colegios, hospitales y otras instituciones.',
};

function ChatBot({ onClose }: { onClose: () => void }) {
  const [msgs, setMsgs] = useState<ChatMsg[]>([
    { role:'bot', text:'¡Hola! 👋 Soy el asistente de NeuroKids.\n\nPuedes escribirme tu pregunta o elegir un tema de las preguntas frecuentes de abajo. ¿En qué puedo ayudarte?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeout(() => endRef.current?.scrollIntoView({ behavior:'smooth' }), 80);
  }, [msgs]);

  const getBotReply = useCallback(async (text: string, faqKey?: string): Promise<string> => {
    // Direct FAQ key lookup
    if (faqKey && FAQ_KB[faqKey]) return FAQ_KB[faqKey];
    // Keyword search in BOT_KB + FAQ_KB
    const lower = text.toLowerCase();
    const allKB = { ...BOT_KB, ...FAQ_KB };
    for (const [key, val] of Object.entries(allKB)) {
      if (lower.includes(key)) return val;
    }
    // Claude API fallback
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
          model:'claude-sonnet-4-6',
          max_tokens:300,
          system:`Eres el asistente virtual de NeuroKids, una clínica de psicología infantil en Moquegua, Perú. Responde de forma amable, breve y útil sobre: psicología infantil, terapia de lenguaje, terapia ocupacional, estimulación temprana, TDAH, TEA (autismo), integración sensorial y escuela para padres. Si no puedes responder con precisión, di exactamente: "No tengo esa información en este momento, pero te pondremos en contacto con nuestro equipo vía WhatsApp."`,
          messages:[{ role:'user', content:text }]
        })
      });
      const data = await res.json();
      return data.content?.[0]?.text ?? 'No tengo esa información en este momento, pero te pondremos en contacto con nuestro equipo vía WhatsApp.';
    } catch {
      return 'No tengo esa información en este momento, pero te pondremos en contacto con nuestro equipo vía WhatsApp.';
    }
  }, []);

  const sendMessage = async (text: string, faqKey?: string) => {
    if (!text.trim() || loading) return;
    setInput('');
    setOpenFaq(null);
    setMsgs(m => [...m, { role:'user', text }]);
    setLoading(true);
    const reply = await getBotReply(text, faqKey);
    setMsgs(m => [...m, { role:'bot', text:reply }]);
    setLoading(false);
    if (reply.includes('WhatsApp')) {
      setTimeout(() => {
        window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent('Hola, vengo del chat web y necesito ayuda.')}`, '_blank');
      }, 1800);
    }
  };

  return (
    <div className="fixed bottom-28 right-6 z-50 w-80 sm:w-96 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
      style={{height:540,border:'1px solid rgba(79,140,255,0.2)',animation:'fadeSlideUp 0.3s ease',background:'var(--bg-card)'}}>

      {/* Header */}
      <div className="p-4 flex items-center justify-between flex-shrink-0" style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'}}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-white font-semibold text-sm">Asistente NeuroKids</div>
            <div className="text-blue-100 text-xs flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-300 inline-block" />En línea
            </div>
          </div>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
          <X className="w-4 h-4 text-white" />
        </button>
      </div>

      {/* Messages */}
      <div ref={chatRef} className="flex-1 overflow-y-auto p-4 space-y-3" style={{background:'var(--bg-subtle)'}}>
        {msgs.map((m, i) => (
          <div key={i} className={`flex gap-2 ${m.role==='user' ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white"
              style={{background: m.role==='user' ? '#0F172A' : 'linear-gradient(135deg,#4F8CFF,#7ED7C1)'}}>
              {m.role==='user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            <div className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-line leading-relaxed ${m.role==='user' ? 'text-white' : ''}`}
              style={{
                background: m.role==='user'
                  ? 'linear-gradient(135deg,#4F8CFF,#3d6fd4)'
                  : 'var(--bg-card)',
                color: m.role==='user' ? 'white' : 'var(--text)',
                boxShadow: m.role==='bot' ? '0 1px 4px rgba(0,0,0,0.08)' : undefined,
              }}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white" style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'}}>
              <Bot className="w-4 h-4" />
            </div>
            <div className="rounded-2xl px-4 py-3 flex gap-1" style={{background:'var(--bg-card)',boxShadow:'0 1px 4px rgba(0,0,0,0.08)'}}>
              {[0,1,2].map(i => <span key={i} className="w-2 h-2 rounded-full animate-bounce" style={{background:'#4F8CFF',animationDelay:`${i*150}ms`}} />)}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* ── FAQ ACCORDION ── */}
      <div className="flex-shrink-0 border-t" style={{borderColor:'var(--border-card)',background:'var(--bg-card)'}}>
        {/* Accordion header trigger */}
        <button
          onClick={() => setOpenFaq(openFaq === '__panel__' ? null : '__panel__')}
          className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-semibold transition-colors"
          style={{color:'var(--text)',borderBottom: openFaq === '__panel__' ? '1px solid var(--border-card)' : 'none'}}>
          <span className="flex items-center gap-2">
            <span>💬</span>
            Preguntas frecuentes
          </span>
          <ChevronDown className="w-4 h-4 transition-transform duration-200" style={{
            transform: openFaq === '__panel__' ? 'rotate(180deg)' : 'rotate(0deg)',
            color:'#4F8CFF'
          }} />
        </button>

        {/* Expanded panel with categories */}
        {openFaq === '__panel__' && (
          <div className="max-h-52 overflow-y-auto" style={{background:'var(--bg-subtle)'}}>
            {FAQ_CATEGORIES.map((cat) => (
              <div key={cat.label}>
                {/* Category sub-header */}
                <button
                  onClick={() => setOpenFaq(openFaq === cat.label ? '__panel__' : cat.label)}
                  className="w-full flex items-center justify-between px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors"
                  style={{
                    color:'#4F8CFF',
                    background: openFaq === cat.label ? 'rgba(79,140,255,0.08)' : 'transparent',
                    borderBottom:'1px solid var(--border-card)'
                  }}>
                  <span>{cat.label}</span>
                  <ChevronDown className="w-3 h-3 transition-transform duration-200" style={{
                    transform: openFaq === cat.label ? 'rotate(180deg)' : 'rotate(0deg)'
                  }} />
                </button>

                {/* Questions list */}
                {openFaq === cat.label && (
                  <div style={{background:'var(--bg-card)'}}>
                    {cat.questions.map((faq) => (
                      <button
                        key={faq.key}
                        onClick={() => sendMessage(faq.q, faq.key)}
                        className="w-full text-left px-5 py-2.5 text-xs transition-all flex items-start gap-2 group"
                        style={{
                          color:'var(--text-muted)',
                          borderBottom:'1px solid var(--border-card)',
                        }}
                        onMouseEnter={e => {
                          (e.currentTarget as HTMLButtonElement).style.background = 'rgba(79,140,255,0.06)';
                          (e.currentTarget as HTMLButtonElement).style.color = 'var(--text)';
                        }}
                        onMouseLeave={e => {
                          (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                          (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)';
                        }}>
                        <ArrowRight className="w-3 h-3 mt-0.5 flex-shrink-0 transition-transform group-hover:translate-x-0.5" style={{color:'#4F8CFF'}} />
                        {faq.q}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Input row */}
        <div className="p-3 flex gap-2" style={{borderTop:'1px solid var(--border-card)'}}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key==='Enter' && sendMessage(input)}
            placeholder="Escribe tu pregunta..."
            className="flex-1 px-4 py-2.5 rounded-xl text-sm focus:outline-none"
            style={{
              background:'var(--bg-subtle)',
              border:'1px solid var(--border-card)',
              color:'var(--text)',
            }}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all hover:scale-105 disabled:opacity-40"
            style={{background:'linear-gradient(135deg,#4F8CFF,#3d6fd4)'}}>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// APPOINTMENT CALENDAR
// ─────────────────────────────────────────────
function AppointmentCalendar({ onClose }: { onClose: () => void }) {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [step, setStep] = useState<'date'|'time'|'confirm'>('date');
  const [name, setName] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const isWeekend = (d: Date) => d.getDay() === 0;
  const isSaturday = (d: Date) => d.getDay() === 6;
  const isPast = (d: Date) => {
    const t = new Date(today); t.setHours(0,0,0,0);
    return d < t;
  };
  const isDisabled = (d: Date) => isPast(d) || isWeekend(d);

  const getDaysInMonth = (y: number, m: number) => new Date(y, m+1, 0).getDate();
  const getFirstDayOfMonth = (y: number, m: number) => new Date(y, m, 1).getDay();

  const generateSlots = (date: Date): string[] => {
    const slots: string[] = [];
    const sat = isSaturday(date);
    const startH = 8, endH = sat ? 13 : 18;
    for (let h = startH; h < endH; h++) {
      for (let m = 0; m < 60; m += 45) {
        const end = new Date(0, 0, 0, h, m + 45);
        if (end.getHours() > endH || (end.getHours() === endH && end.getMinutes() > 0)) break;
        // Skip 12:00–13:00 lunch (Mon-Fri only)
        if (!sat && h === 12) continue;
        const hh = String(h).padStart(2,'0'), mm = String(m).padStart(2,'0');
        const eh = String(end.getHours()).padStart(2,'0'), em = String(end.getMinutes()).padStart(2,'0');
        slots.push(`${hh}:${mm} – ${eh}:${em}`);
      }
    }
    return slots;
  };

  const toggleSlot = (slot: string) => {
    setSelectedSlots(prev =>
      prev.includes(slot)
        ? prev.filter(s => s !== slot)
        : prev.length >= 2 ? prev : [...prev, slot]
    );
  };

  const y = currentMonth.getFullYear(), mo = currentMonth.getMonth();
  const daysInMonth = getDaysInMonth(y, mo);
  const firstDay = getFirstDayOfMonth(y, mo);
  const dayNames = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  const monthNames = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

  const formatDate = (d: Date) => `${d.getDate()} de ${monthNames[d.getMonth()]} de ${d.getFullYear()}`;

  const handleConfirm = () => {
    const dateStr = selectedDate ? formatDate(selectedDate) : '';
    const slotsStr = selectedSlots.join(' y ');
    const msg = `Hola NeuroKids! Deseo agendar una cita:\n📅 Fecha: ${dateStr}\n🕐 Horario: ${slotsStr}\n👤 Nombre: ${name || 'Por confirmar'}`;
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
    setConfirmed(true);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" />
      <div data-dm="modal-bg" className="relative z-10 bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={e => e.stopPropagation()}
        style={{animation:'modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1)'}}>
        <style>{`@keyframes modalIn { from { opacity:0; transform:scale(0.9) translateY(20px); } to { opacity:1; transform:scale(1) translateY(0); } }`}</style>

        {/* Header */}
        <div className="p-5 flex items-center justify-between" style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'}}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-white font-heading font-bold">Agendar cita</div>
              <div className="text-blue-100 text-xs">
                {step==='date'?'Selecciona una fecha':step==='time'?'Elige tu horario':'Confirmar reserva'}
              </div>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
            <X className="w-4 h-4 text-white" />
          </button>
        </div>

        <div className="p-5 max-h-[70vh] overflow-y-auto">
          {confirmed ? (
            <div className="text-center py-8">
              <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style={{background:'#F0FDF9'}}>
                <CheckCircle className="w-10 h-10" style={{color:'#7ED7C1'}} />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2" style={{color:'var(--text)'}}>¡Solicitud enviada!</h3>
              <p className="text-sm mb-6" style={{color:'var(--text-muted)'}}>Te hemos redirigido a WhatsApp. Nuestro equipo confirmará tu cita en menos de 2 horas.</p>
              <button onClick={onClose} className="px-6 py-3 rounded-2xl text-white font-semibold text-sm" style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'}}>
                Cerrar
              </button>
            </div>
          ) : step === 'date' ? (
            <>
              {/* Month nav */}
              <div className="flex items-center justify-between mb-4">
                <button onClick={() => setCurrentMonth(new Date(y, mo-1, 1))}
                  className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-blue-50 flex items-center justify-center transition-colors">
                  <ChevronLeft className="w-4 h-4 text-slate-600" />
                </button>
                <span className="font-heading font-bold" style={{color:'var(--text)'}}>{monthNames[mo]} {y}</span>
                <button onClick={() => setCurrentMonth(new Date(y, mo+1, 1))}
                  className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-blue-50 flex items-center justify-center transition-colors">
                  <ChevronRight className="w-4 h-4 text-slate-600" />
                </button>
              </div>

              {/* Day names */}
              <div className="grid grid-cols-7 mb-2">
                {dayNames.map(d => (
                  <div key={d} className="text-center text-xs font-semibold text-slate-400 py-1">{d}</div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-1">
                {Array.from({length: firstDay}).map((_, i) => <div key={`e${i}`} />)}
                {Array.from({length: daysInMonth}).map((_, i) => {
                  const day = new Date(y, mo, i+1);
                  const disabled = isDisabled(day);
                  const isSelected = selectedDate?.toDateString() === day.toDateString();
                  const isToday = day.toDateString() === today.toDateString();
                  return (
                    <button key={i} disabled={disabled} onClick={() => { setSelectedDate(day); setSelectedSlots([]); }}
                      className={`h-10 w-full rounded-xl text-sm font-medium transition-all duration-200 ${
                        isSelected ? 'text-white scale-105 shadow-md' :
                        disabled ? 'text-slate-300 cursor-not-allowed' :
                        isToday ? 'font-bold' :
                        'text-slate-700 hover:bg-blue-50'
                      }`}
                      style={isSelected ? {background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'} :
                             isToday && !disabled ? {color:'#4F8CFF', border:'1px solid #4F8CFF40'} : undefined}>
                      {i+1}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs mt-3 text-center" style={{color:'var(--text-faint)'}}>Lun–Vie 8:00–18:00 · Sáb 8:00–13:00 · Almuerzo 12:00–13:00</p>

              <button disabled={!selectedDate}
                onClick={() => setStep('time')}
                className="mt-4 w-full py-3 rounded-2xl text-white font-semibold text-sm transition-all hover:scale-[1.02] disabled:opacity-40"
                style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'}}>
                Continuar →
              </button>
            </>
          ) : step === 'time' ? (
            <>
              <div className="flex items-center gap-2 mb-4">
                <button onClick={() => setStep('date')} className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center">
                  <ChevronLeft className="w-4 h-4 text-slate-600" />
                </button>
                <span className="text-sm font-semibold" style={{color:'var(--text)'}}>{selectedDate && formatDate(selectedDate)}</span>
              </div>

              <p className="text-xs mb-3" style={{color:'var(--text-muted)'}}>Selecciona hasta <strong>2 turnos</strong> de 45 min {selectedSlots.length > 0 && `(${selectedSlots.length}/2 seleccionados)`}</p>

              <div className="grid grid-cols-2 gap-2">
                {selectedDate && generateSlots(selectedDate).map(slot => {
                  const sel = selectedSlots.includes(slot);
                  const maxed = selectedSlots.length >= 2 && !sel;
                  return (
                    <button key={slot} disabled={maxed} onClick={() => toggleSlot(slot)}
                      className={`py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                        sel ? 'text-white shadow-md scale-[1.02]' :
                        maxed ? 'bg-slate-100 text-slate-300 cursor-not-allowed' :
                        'bg-slate-50 text-slate-700 hover:bg-blue-50 border border-slate-200'
                      }
                      }`}
                      style={sel ? {background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'} : undefined}>
                      {slot}
                    </button>
                  );
                })}
              </div>

              <button disabled={selectedSlots.length === 0}
                onClick={() => setStep('confirm')}
                className="mt-4 w-full py-3 rounded-2xl text-white font-semibold text-sm transition-all hover:scale-[1.02] disabled:opacity-40"
                style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'}}>
                Continuar →
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-5">
                <button onClick={() => setStep('time')} className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center">
                  <ChevronLeft className="w-4 h-4 text-slate-600" />
                </button>
                <span className="text-sm font-semibold text-slate-700">Confirmar reserva</span>
              </div>

              <div className="rounded-2xl p-4 mb-4 space-y-3" style={{background:'#EFF6FF'}}>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5" style={{color:'#4F8CFF'}} />
                  <div>
                    <div className="text-xs" style={{color:'var(--text-muted)'}}>Fecha</div>
                    <div className="text-sm font-semibold" style={{color:'var(--text)'}}>{selectedDate && formatDate(selectedDate)}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 mt-0.5" style={{color:'#4F8CFF'}} />
                  <div>
                    <div className="text-xs" style={{color:'var(--text-muted)'}}>Turnos seleccionados</div>
                    {selectedSlots.map(s => <div key={s} className="text-sm font-semibold" style={{color:'var(--text)'}}>{s}</div>)}
                  </div>
                </div>
              </div>

              <input value={name} onChange={e => setName(e.target.value)}
                placeholder="Tu nombre (opcional)"
                data-dm="input" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm mb-4 focus:outline-none focus:border-blue-400" />

              <p className="text-xs mb-4 text-center" style={{color:'var(--text-faint)'}}>Al confirmar serás redirigido a WhatsApp para finalizar tu reserva.</p>

              <button onClick={handleConfirm}
                className="w-full py-4 rounded-2xl text-white font-semibold text-sm transition-all hover:scale-[1.02] shadow-xl"
                style={{background:'linear-gradient(135deg,#25D366,#1eab52)'}}>
                <MessageCircle className="w-5 h-5 inline mr-2" />
                Confirmar por WhatsApp
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// BLOG MODAL with AI content
// ─────────────────────────────────────────────
function BlogModal({ post, onClose }: { post: typeof BLOG_POSTS[0]; onClose: () => void }) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const h = (e: KeyboardEvent) => { if (e.key==='Escape') onClose(); };
    window.addEventListener('keydown', h);

    // Fetch article content via Claude API
    const fetchContent = async () => {
      try {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body:JSON.stringify({
            model:'claude-sonnet-4-6',
            max_tokens:800,
            messages:[{
              role:'user',
              content:`Escribe un artículo informativo y útil en español sobre: "${post.title}". 
              El artículo debe estar orientado a padres de familia en Perú. 
              Incluye: introducción breve, 3-4 puntos clave con subencabezados, y un cierre motivador.
              Usa emojis en los subencabezados. Sé práctico y empático. Máximo 400 palabras.
              NO uses markdown con asteriscos, escribe en texto limpio con saltos de línea.`
            }]
          })
        });
        const data = await res.json();
        setContent(data.content?.[0]?.text ?? 'No se pudo cargar el contenido.');
      } catch {
        setContent('No se pudo cargar el contenido en este momento. Por favor intenta más tarde.');
      }
      setLoading(false);
    };

    fetchContent();
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', h); };
  }, [onClose, post.title]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" />
      <div data-dm="modal-bg" className="relative z-10 bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
        style={{animation:'modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1)'}}>
        <style>{`@keyframes modalIn { from { opacity:0; transform:scale(0.9) translateY(20px); } to { opacity:1; transform:scale(1) translateY(0); } }`}</style>

        {/* Header image area */}
        <div className="h-40 relative overflow-hidden rounded-t-3xl flex items-center justify-center"
          style={{background:`linear-gradient(135deg,${post.color}20,${post.color}05)`}}>
          <BookOpen className="w-20 h-20 opacity-20" style={{color:post.color}} />
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white" style={{background:post.color}}>
            {post.cat}
          </div>
          <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/80 flex items-center justify-center hover:bg-white transition-colors shadow-md">
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        <div className="p-6">
          {/* Meta */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs" style={{color:'var(--text-faint)'}}>{post.date}</span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="text-xs text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {post.read} de lectura</span>
          </div>

          {/* Title */}
          <h2 className="font-heading font-bold text-2xl mb-3 leading-tight" style={{color:'var(--text)'}}>{post.title}</h2>
          <p className="text-sm leading-relaxed mb-5" style={{color:'var(--text-muted)'}}>{post.excerpt}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag: string, ti: number) => (
              <span key={ti} className="px-3 py-1 rounded-full text-xs font-semibold" style={{background:`${post.color}15`,color:post.color}}>{tag}</span>
            ))}
          </div>

          {/* Highlights from real data */}
          <div className="rounded-2xl p-5 mb-5" style={{background:`${post.color}08`,border:`1px solid ${post.color}20`}}>
            <h4 className="font-heading font-bold text-base mb-4 flex items-center gap-2" style={{color:'var(--text)'}}>
              <CheckCircle className="w-5 h-5" style={{color:post.color}} />
              Lo más importante
            </h4>
            <div className="space-y-3">
              {post.highlights.map((h: string, hi: number) => (
                <div key={hi} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold mt-0.5" style={{background:post.color}}>
                    {hi + 1}
                  </div>
                  <span className="text-sm leading-relaxed" style={{color:'var(--text)'}}>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI-generated extended content */}
          <div className="mb-5">
            <h4 className="font-heading font-bold text-base mb-3" style={{color:'var(--text)'}}>Más información</h4>
            {loading ? (
              <div className="space-y-2.5 animate-pulse">
                {[...Array(5)].map((_,i) => <div key={i} className="h-3.5 rounded bg-slate-100" style={{width:`${75+Math.random()*25}%`}} />)}
              </div>
            ) : (
              <div className="leading-relaxed text-sm whitespace-pre-line" style={{color:'var(--text-muted)'}}>{content}</div>
            )}
          </div>

          {/* Fact highlight */}
          <div className="rounded-2xl p-4 mb-6 flex items-start gap-3" style={{background:'#FFF8EC',border:'1px solid #FFC85730'}}>
            <Sparkles className="w-5 h-5 flex-shrink-0 mt-0.5" style={{color:'#FFC857'}} />
            <div>
              <p className="text-sm font-semibold" style={{color:'var(--text)'}}>{post.fact}</p>
              <p className="text-xs mt-1" style={{color:'var(--text-faint)'}}>Fuente: {post.source}</p>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-4 border-t border-slate-100">
            <p className="text-sm mb-4" style={{color:'var(--text-muted)'}}>¿Tienes dudas sobre este tema? Nuestros especialistas pueden orientarte de forma personalizada.</p>
            <a href={`https://wa.me/${PHONE}?text=${encodeURIComponent('Hola, leí el artículo sobre: ' + post.title + ' y tengo preguntas.')}`}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-semibold text-sm transition-all hover:scale-105 hover:shadow-lg"
              style={{background:'linear-gradient(135deg,#25D366,#1eab52)'}}>
              <svg viewBox="0 0 32 32" className="w-5 h-5 fill-white" xmlns="http://www.w3.org/2000/svg"><path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.64 4.64 1.84 6.64L2.667 29.333l6.907-1.813A13.267 13.267 0 0 0 16.004 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.004 2.667zm0 24A10.613 10.613 0 0 1 10.4 25.04l-.373-.227-3.893 1.013 1.04-3.787-.24-.387A10.587 10.587 0 0 1 5.333 16c0-5.88 4.787-10.667 10.667-10.667S26.667 10.12 26.667 16 21.88 26.667 16 26.667zm5.84-7.987c-.32-.16-1.893-.933-2.187-1.04-.293-.107-.507-.16-.72.16-.213.32-.827 1.04-.987 1.227-.16.213-.333.24-.64.08-.32-.16-1.347-.493-2.56-1.573-.947-.84-1.587-1.88-1.774-2.2-.186-.32-.02-.493.14-.653.147-.147.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.987-2.373-.253-.613-.52-.533-.72-.547-.186-.013-.4-.013-.613-.013-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667s1.147 3.093 1.307 3.307c.16.213 2.253 3.44 5.453 4.827.76.333 1.36.533 1.827.68.76.24 1.453.213 2 .133.613-.093 1.893-.773 2.16-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.613-.373z"/></svg>
              Consultar con un especialista
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// VIDEO MODAL
// ─────────────────────────────────────────────
function VideoModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const h = (e: KeyboardEvent) => { if (e.key==='Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', h); };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" />
      <div className="relative z-10 w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl"
        onClick={e => e.stopPropagation()}
        style={{animation:'modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1)'}}>
        <div className="relative" style={{paddingTop:'56.25%'}}>
          {/* Placeholder - replace src with real YouTube embed URL */}
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
            title="NeuroKids - Nuestro Proceso"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
            allowFullScreen
          />
        </div>
        <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors">
          <X className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PAGE SECTIONS
// ─────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, toggle } = useDarkMode();
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h);
  }, []);
  const navLinks = ['Servicios','Nosotros','Equipo','Testimonios','Blog','Contacto'];
  return (
    <nav data-dm="nav" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'}}>
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="font-heading font-bold text-xl" style={{color:'var(--text)'}}>Neuro<span style={{color:'#4F8CFF'}}>Kids</span></span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(l => <a key={l} href={`#${l.toLowerCase()}`} className="text-sm font-medium text-slate-600 hover:text-blue-500 transition-colors">{l}</a>)}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <button onClick={toggle}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
            style={{background:'var(--bg-subtle)',border:'1px solid var(--border-card)'}}
            aria-label="Cambiar tema">
            {dark
              ? <Sun className="w-4 h-4" style={{color:'#FFC857'}} />
              : <Moon className="w-4 h-4" style={{color:'#4F8CFF'}} />}
          </button>
          <a href={`https://wa.me/${PHONE}?text=Hola,%20deseo%20agendar%20una%20evaluación`} target="_blank" rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{background:'linear-gradient(135deg,#4F8CFF,#3d6fd4)'}}>Reservar cita</a>
        </div>
        <div className="md:hidden flex items-center gap-2">
          <button onClick={toggle}
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{background:'var(--bg-subtle)',border:'1px solid var(--border-card)'}}
            aria-label="Cambiar tema">
            {dark
              ? <Sun className="w-4 h-4" style={{color:'#FFC857'}} />
              : <Moon className="w-4 h-4" style={{color:'#4F8CFF'}} />}
          </button>
          <button className="p-2" onClick={() => setMenuOpen(!menuOpen)}><Menu className="w-6 h-6" style={{color:'var(--text)'}} /></button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden glass border-t border-white/50 px-6 py-4 flex flex-col gap-4">
          {navLinks.map(l => <a key={l} href={`#${l.toLowerCase()}`} className="text-sm font-medium text-slate-700" onClick={() => setMenuOpen(false)}>{l}</a>)}
          <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white text-center" style={{background:'linear-gradient(135deg,#4F8CFF,#3d6fd4)'}}>Reservar cita</a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setTimeout(() => setMounted(true), 100); }, []);
  return (
    <section id="inicio" data-dm="hero" className="relative min-h-screen flex items-center overflow-hidden" style={{background:'linear-gradient(135deg,#f0f7ff 0%,#fafffe 50%,#fff8f0 100%)'}}>
      <div className="absolute top-20 right-10 w-96 h-96 rounded-full opacity-30 animate-float" style={{background:'radial-gradient(circle,#4F8CFF40,transparent 70%)'}} />
      <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full opacity-25 animate-float-delayed" style={{background:'radial-gradient(circle,#7ED7C140,transparent 70%)'}} />
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-16 items-center">
        <div className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-8 glass" style={{color:'#4F8CFF',border:'1px solid #4F8CFF30'}}>
            <Sparkles className="w-4 h-4" />Clínica #1 en Psicología Infantil · Moquegua
          </div>
          <h1 className="font-heading font-black text-5xl lg:text-6xl xl:text-7xl leading-tight mb-6" style={{color:'var(--text)'}}>
            Impulsamos el <span className="text-gradient">potencial</span> de cada niño.
          </h1>
          <p className="text-lg leading-relaxed mb-10 max-w-lg" style={{color:'var(--text-muted)'}}>
            Acompañamos el desarrollo emocional, cognitivo y social de tu hijo mediante terapias especializadas basadas en <span className="font-semibold text-slate-700">evidencia científica</span>.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a href={`https://wa.me/${PHONE}?text=Hola,%20deseo%20reservar%20una%20evaluación`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-white font-semibold text-base transition-all duration-300 hover:scale-105 hover:shadow-xl"
              style={{background:'linear-gradient(135deg,#4F8CFF,#3d6fd4)',boxShadow:'0 10px 30px rgba(79,140,255,0.3)'}}>
              <Phone className="w-5 h-5" />Reservar evaluación
            </a>
            <a href="#servicios" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-300 hover:scale-105 glass" style={{color:'#0F172A',border:'1px solid rgba(79,140,255,0.2)'}}>
              Explorar servicios<ChevronDown className="w-5 h-5" />
            </a>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex -space-x-3">
              {['#4F8CFF','#7ED7C1','#FFC857','#4F8CFF'].map((c,i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold" style={{background:c}}>{['P','M','A','R'][i]}</div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 mb-0.5">{[...Array(5)].map((_,i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}</div>
              <p className="text-sm" style={{color:'var(--text-muted)'}}><span className="font-semibold" style={{color:'var(--text)'}}>+5,000 familias</span> confían en nosotros</p>
            </div>
          </div>
        </div>
        <div className={`relative transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="rounded-3xl overflow-hidden shadow-2xl" style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)',padding:'3px'}}>
            <div data-dm="card" className="rounded-3xl overflow-hidden" style={{background:'linear-gradient(135deg,#EFF6FF,#F0FDF9)'}}>
              <div className="p-8 text-center">
                <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-white shadow-xl" style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'}}>
                  <Brain className="w-12 h-12" />
                </div>
                <h3 className="font-heading font-bold text-2xl text-slate-800 mb-2">NeuroKids</h3>
                <p className="text-sm mb-6" style={{color:'var(--text-muted)'}}>Centro especializado en salud mental infantil</p>
                <div className="grid grid-cols-3 gap-4">
                  {[{n:'5,000+',l:'Familias'},{n:'98%',l:'Satisfacción'},{n:'11',l:'Especialidades'}].map((s,i) => (
                    <div key={i} className="glass rounded-2xl p-3">
                      <div className="font-heading font-black text-lg" style={{color:'#4F8CFF'}}>{s.n}</div>
                      <div className="text-xs" style={{color:'var(--text-muted)'}}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -left-6 top-1/4 glass rounded-2xl p-4 shadow-xl animate-float" style={{border:'1px solid rgba(79,140,255,0.2)'}}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background:'#EFF6FF'}}><CheckCircle className="w-5 h-5" style={{color:'#4F8CFF'}} /></div>
              <div><div className="text-xs font-semibold text-slate-700">Evaluación completa</div><div className="text-xs text-slate-400">Diagnóstico integral</div></div>
            </div>
          </div>
          <div className="absolute -right-6 bottom-1/4 glass rounded-2xl p-4 shadow-xl animate-float-delayed" style={{border:'1px solid rgba(126,215,193,0.2)'}}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background:'#F0FDF9'}}><Heart className="w-5 h-5" style={{color:'#7ED7C1'}} /></div>
              <div><div className="text-xs font-semibold text-slate-700">Atención amorosa</div><div className="text-xs text-slate-400">Equipo certificado</div></div>
            </div>
          </div>
        </div>
      </div>
      <a href="#estadisticas" className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 animate-bounce">
        <span className="text-xs">Descubre más</span><ChevronDown className="w-5 h-5" />
      </a>
    </section>
  );
}

function StatCard({ stat, inView }: { stat: typeof STATS[0]; inView: boolean }) {
  const count = useCounter(stat.value, inView);
  const Icon = stat.icon;
  return (
    <div className="text-center group">
      <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-110" style={{background:'linear-gradient(135deg,#4F8CFF15,#7ED7C115)'}}>
        <Icon className="w-7 h-7" style={{color:'#4F8CFF'}} />
      </div>
      <div className="font-heading font-black text-5xl mb-2 text-gradient">{stat.value >= 1000 ? count.toLocaleString() : count}{stat.suffix}</div>
      <div className="text-slate-500 font-medium">{stat.label}</div>
    </div>
  );
}

function Stats() {
  const { ref, inView } = useInView();
  return (
    <section id="estadisticas" ref={ref} className="py-24 relative overflow-hidden" style={{background:'#0F172A'}}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-12 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {STATS.map(s => <StatCard key={s.label} stat={s} inView={inView} />)}
        </div>
      </div>
    </section>
  );
}

function Proceso() {
  const { ref, inView } = useInView();
  const [showVideo, setShowVideo] = useState(false);
  return (
    <section ref={ref} data-dm="section-white" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 glass" style={{color:'#4F8CFF',border:'1px solid #4F8CFF30'}}>
            <Play className="w-4 h-4" />Nuestro proceso
          </div>
          <h2 className="font-heading font-black text-4xl lg:text-5xl mb-4" style={{color:'var(--text)'}}>
            Del primer contacto al <span className="text-gradient">primer logro</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto mb-6" style={{color:'var(--text-muted)'}}>
            Un proceso claro, transparente y centrado en los resultados de tu hijo.
          </p>
          <button onClick={() => setShowVideo(true)}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl text-white font-semibold text-sm transition-all duration-300 hover:scale-105 hover:shadow-xl"
            style={{background:'linear-gradient(135deg,#0F172A,#1E293B)'}}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'}}>
              <Play className="w-4 h-4 text-white fill-white" />
            </div>
            Ver video del proceso
          </button>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-200 to-transparent" style={{top:'3rem'}} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-4">
            {PROCESO.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} className={`relative text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{transitionDelay:`${i * 120}ms`}}>
                  <div data-dm="process-circle" className="w-24 h-24 rounded-full mx-auto mb-4 flex flex-col items-center justify-center shadow-lg relative z-10 bg-white border-4 transition-transform duration-300 hover:scale-110" style={{borderColor:p.color}}>
                    <Icon className="w-6 h-6 mb-1" style={{color:p.color}} />
                    <span className="text-xs font-bold text-slate-400">{String(i+1).padStart(2,'0')}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-sm mb-2" style={{color:'var(--text)'}}>{p.title}</h3>
                  <p className="text-xs leading-relaxed" style={{color:'var(--text-muted)'}}>{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {showVideo && <VideoModal onClose={() => setShowVideo(false)} />}
    </section>
  );
}

function ServiceModal({ service, onClose }: { service: typeof SERVICES[0]; onClose: () => void }) {
  const Icon = service.icon;
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const h = (e: KeyboardEvent) => { if (e.key==='Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', h); };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" />
      <div data-dm="modal-bg" className="relative z-10 bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()} style={{animation:'modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1)'}}>
        <style>{`@keyframes modalIn { from { opacity:0; transform:scale(0.9) translateY(20px); } to { opacity:1; transform:scale(1) translateY(0); } }`}</style>
        <div data-dm="modal-bg" className="sticky top-0 z-10 flex items-center justify-between p-6 bg-white border-b border-slate-100 rounded-t-3xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{background:service.bg}}><Icon className="w-7 h-7" style={{color:service.color}} /></div>
            <h3 className="font-heading font-bold text-2xl" style={{color:'var(--text)'}}>{service.name}</h3>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-100 hover:bg-slate-200 transition-colors"><X className="w-5 h-5 text-slate-600" /></button>
        </div>
        <div className="p-6 space-y-6">
          <p className="leading-relaxed" style={{color:'var(--text-muted)'}}>{service.description}</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl p-4" style={{background:service.bg}}>
              <div className="text-xs font-semibold uppercase tracking-wide mb-1" style={{color:'var(--text-muted)'}}>Frecuencia</div>
              <div className="font-semibold text-sm" style={{color:'var(--text)'}}>{service.frecuencia}</div>
            </div>
            <div className="rounded-2xl p-4" style={{background:service.bg}}>
              <div className="text-xs font-semibold uppercase tracking-wide mb-1" style={{color:'var(--text-muted)'}}>Duración</div>
              <div className="font-semibold text-sm" style={{color:'var(--text)'}}>{service.duracion}</div>
            </div>
          </div>
          <div>
            <h4 className="font-heading font-bold text-lg mb-3" style={{color:'var(--text)'}}>Beneficios</h4>
            <div className="space-y-2">
              {service.beneficios.map((b,i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center" style={{background:service.bg}}><CheckCircle className="w-3 h-3" style={{color:service.color}} /></div>
                  <span className="text-slate-600 text-sm">{b}</span>
                </div>
              ))}
            </div>
          </div>
          <div><h4 className="font-heading font-bold text-lg mb-2" style={{color:'var(--text)'}}>Objetivo terapéutico</h4><p className="text-sm leading-relaxed" style={{color:'var(--text-muted)'}}>{service.objetivos}</p></div>
          <div><h4 className="font-heading font-bold text-lg mb-2" style={{color:'var(--text)'}}>Casos recomendados</h4><p className="text-sm leading-relaxed" style={{color:'var(--text-muted)'}}>{service.casos}</p></div>
          <a href={`https://wa.me/${PHONE}?text=Hola,%20me%20interesa%20${encodeURIComponent(service.name)}`} target="_blank" rel="noopener noreferrer"
            className="block w-full py-4 rounded-2xl text-white font-semibold text-center transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
            style={{background:`linear-gradient(135deg,${service.color},${service.color}cc)`}}>
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function Services() {
  const { ref, inView } = useInView();
  const [selected, setSelected] = useState<typeof SERVICES[0] | null>(null);
  return (
    <section id="servicios" ref={ref} data-dm="section-light" className="py-28" style={{background:'var(--bg-subtle)'}}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 glass" style={{color:'#4F8CFF',border:'1px solid #4F8CFF30'}}>
            <Sparkles className="w-4 h-4" />Nuestros servicios
          </div>
          <h2 className="font-heading font-black text-4xl lg:text-5xl mb-4" style={{color:'var(--text)'}}>
            Terapias especializadas para <span className="text-gradient">cada niño</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{color:'var(--text-muted)'}}>Un equipo multidisciplinario trabajando en conjunto para el bienestar integral de tu hijo.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {SERVICES.map((s,i) => {
            const Icon = s.icon;
            return (
              <div key={s.id}
                data-dm="card" className={`group bg-white rounded-3xl p-6 border border-slate-100 cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-xl card-shadow ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{transitionDelay:`${i * 50}ms`}}
                onClick={() => setSelected(s)}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110" style={{background:s.bg}}>
                  <Icon className="w-7 h-7" style={{color:s.color}} />
                </div>
                <h3 data-dm="text-dark" className="font-heading font-bold text-lg mb-2 group-hover:text-blue-500 transition-colors" style={{color:'var(--text)'}}>{s.name}</h3>
                <p data-dm="text-muted" className="text-slate-500 text-sm leading-relaxed mb-4">{s.short}</p>
                <div className="flex items-center gap-1 text-sm font-semibold" style={{color:s.color}}>
                  Más información <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {selected && <ServiceModal service={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function WhyUs() {
  const { ref, inView } = useInView();
  const features = [
    {icon:Heart,title:'Atención personalizada',desc:'Cada niño es único. Diseñamos planes terapéuticos individualizados que se adaptan a sus necesidades específicas.',color:'#4F8CFF'},
    {icon:Award,title:'Especialistas certificados',desc:'Nuestro equipo cuenta con formación de posgrado, certificaciones internacionales y constante actualización.',color:'#7ED7C1'},
    {icon:ClipboardList,title:'Evaluación integral',desc:'Diagnóstico completo que considera todas las áreas del desarrollo para una intervención precisa y efectiva.',color:'#FFC857'},
    {icon:Globe,title:'Tecnología moderna',desc:'Herramientas digitales de última generación para evaluaciones, seguimiento y reportes de progreso.',color:'#4F8CFF'},
    {icon:TrendingUp,title:'Seguimiento continuo',desc:'Monitoreamos el progreso de cada niño y ajustamos el plan terapéutico para maximizar los resultados.',color:'#7ED7C1'},
    {icon:Users,title:'Enfoque multidisciplinario',desc:'Los especialistas trabajan en equipo coordinado para dar una respuesta integral a cada caso.',color:'#FFC857'},
  ];
  return (
    <section id="nosotros" ref={ref} className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid lg:grid-cols-2 gap-16 items-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 glass" style={{color:'#4F8CFF',border:'1px solid #4F8CFF30'}}>
              <Shield className="w-4 h-4" />¿Por qué elegirnos?
            </div>
            <h2 className="font-heading font-black text-4xl lg:text-5xl mb-6" style={{color:'var(--text)'}}>
              La diferencia está en <span className="text-gradient">los detalles</span>
            </h2>
            <p className="text-lg leading-relaxed mb-8" style={{color:'var(--text-muted)'}}>No somos una clínica más. Somos un equipo apasionado que cree profundamente en el potencial de cada niño. Combinamos ciencia, tecnología y calidez humana para hacer la diferencia.</p>
            <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl"
              style={{background:'linear-gradient(135deg,#4F8CFF,#3d6fd4)'}}>
              Conocer al equipo <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {features.map((f,i) => {
              const Icon = f.icon;
              return (
                <div key={i} data-dm="why-card" className="group bg-white rounded-2xl p-5 border border-slate-100 hover:border-blue-200 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110" style={{background:`${f.color}15`}}>
                    <Icon className="w-6 h-6" style={{color:f.color}} />
                  </div>
                  <h3 className="font-heading font-semibold text-sm mb-2" style={{color:'var(--text)'}}>{f.title}</h3>
                  <p className="text-xs leading-relaxed" style={{color:'var(--text-muted)'}}>{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Technology() {
  const { ref, inView } = useInView();
  const items = [
    {icon:Microscope,title:'Evaluaciones digitales',desc:'Herramientas estandarizadas internacionalmente para diagnósticos precisos.'},
    {icon:TrendingUp,title:'Seguimiento del progreso',desc:'Dashboards en tiempo real para monitorear cada avance del niño.'},
    {icon:ClipboardList,title:'Informes interactivos',desc:'Reportes completos digitales accesibles para padres y colegios.'},
    {icon:Brain,title:'Terapias basadas en evidencia',desc:'Protocolos validados científicamente con los mejores resultados.'},
    {icon:Globe,title:'Plataforma de padres',desc:'Acceso 24/7 a materiales, tareas y comunicación con el terapeuta.'},
  ];
  return (
    <section className="py-28 relative overflow-hidden" style={{background:'linear-gradient(135deg,#0F172A 0%,#1E293B 100%)'}}>
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10" style={{background:'radial-gradient(circle,#4F8CFF,transparent 70%)'}} />
      <div className="relative z-10 max-w-7xl mx-auto px-6" ref={ref}>
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4" style={{color:'#7ED7C1',background:'rgba(126,215,193,0.1)',border:'1px solid rgba(126,215,193,0.3)'}}>
            <Zap className="w-4 h-4" />Tecnología & Metodología
          </div>
          <h2 className="font-heading font-black text-4xl lg:text-5xl mb-4 text-white">
            Ciencia de <span style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>última generación</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Integramos tecnología de punta con metodologías terapéuticas probadas para ofrecer la atención más avanzada del Perú.</p>
        </div>
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-5 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {items.map((item,i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="glass-dark rounded-2xl p-6 group hover:border-blue-500/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{background:'rgba(79,140,255,0.15)'}}>
                  <Icon className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="font-heading font-semibold text-white text-lg mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
          <div className="rounded-2xl p-6 flex flex-col justify-between" style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'}}>
            <div>
              <Sparkles className="w-8 h-8 text-white mb-4" />
              <h3 className="font-heading font-bold text-white text-xl mb-2">¿Listo para empezar?</h3>
              <p className="text-blue-100 text-sm">Agenda una evaluación hoy y descubre el potencial de tu hijo.</p>
            </div>
            <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer"
              className="mt-6 block w-full py-3 bg-white rounded-xl text-center font-semibold text-sm transition-all duration-300 hover:scale-105"
              style={{color:'#4F8CFF'}}>Agendar ahora</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Team() {
  const { ref, inView } = useInView();
  return (
    <section id="equipo" ref={ref} className="py-28" style={{background:'var(--bg-subtle)'}}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 glass" style={{color:'#4F8CFF',border:'1px solid #4F8CFF30'}}>
            <Users className="w-4 h-4" />Nuestro equipo
          </div>
          <h2 className="font-heading font-black text-4xl lg:text-5xl mb-4" style={{color:'var(--text)'}}>
            Especialistas que <span className="text-gradient">transforman vidas</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((m,i) => (
            <div key={i}
              data-dm="card" className={`group bg-white rounded-3xl overflow-hidden border border-slate-100 card-shadow transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{transitionDelay:`${i * 100}ms`}}>
              <div className="h-52 flex items-center justify-center relative overflow-hidden" style={{background:`linear-gradient(135deg,${m.color}20,${m.color}05)`}}>
                <div className="w-28 h-28 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-xl transition-transform duration-300 group-hover:scale-110"
                  style={{background:`linear-gradient(135deg,${m.color},${m.color}aa)`}}>{m.initials}</div>
                <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-green-400 flex items-center justify-center"><CheckCircle className="w-4 h-4 text-white" /></div>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-bold text-base mb-1" style={{color:'var(--text)'}}>{m.name}</h3>
                <p className="text-sm mb-3" style={{color:m.color}}>{m.role}</p>
                <div className="flex justify-between text-xs" style={{color:'var(--text-muted)'}}>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {m.exp}</span>
                  <span className="flex items-center gap-1"><Award className="w-3 h-3" /> {m.cert}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { ref, inView } = useInView();
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c+1) % TESTIMONIOS.length), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <section id="testimonios" ref={ref} className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 glass" style={{color:'#4F8CFF',border:'1px solid #4F8CFF30'}}>
            <Heart className="w-4 h-4" />Testimonios
          </div>
          <h2 className="font-heading font-black text-4xl lg:text-5xl mb-4" style={{color:'var(--text)'}}>
            Familias que <span className="text-gradient">confían en nosotros</span>
          </h2>
        </div>
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-3xl">
            <div className="transition-all duration-500 flex" style={{transform:`translateX(-${current * 100}%)`}}>
              {TESTIMONIOS.map((t,i) => (
                <div key={i} data-dm="testimonial-card" className="min-w-full p-8 lg:p-12 rounded-3xl" style={{background:'linear-gradient(135deg,#F8FAFC,#EFF6FF)'}}>
                  <div className="flex items-center gap-1 mb-6">{[...Array(t.rating)].map((_,j) => <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}</div>
                  <blockquote className="font-heading font-medium text-xl lg:text-2xl leading-relaxed mb-8" style={{color:'var(--text)'}}>"{t.text}"</blockquote>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'}}>{t.name.charAt(0)}</div>
                    <div><div className="font-heading font-bold" style={{color:'var(--text)'}}>{t.name}</div><div className="text-sm" style={{color:'var(--text-muted)'}}>{t.role}</div></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={() => setCurrent(c => (c-1+TESTIMONIOS.length)%TESTIMONIOS.length)} className="w-10 h-10 rounded-full bg-slate-100 hover:bg-blue-50 flex items-center justify-center transition-colors"><ChevronLeft className="w-5 h-5 text-slate-600" /></button>
            <div className="flex gap-2">
              {TESTIMONIOS.map((_,i) => <button key={i} onClick={() => setCurrent(i)} className="h-2 rounded-full transition-all duration-300" style={{width: i===current ? 24 : 8, background: i===current ? '#4F8CFF' : '#CBD5E1'}} />)}
            </div>
            <button onClick={() => setCurrent(c => (c+1)%TESTIMONIOS.length)} className="w-10 h-10 rounded-full bg-slate-100 hover:bg-blue-50 flex items-center justify-center transition-colors"><ChevronRight className="w-5 h-5 text-slate-600" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

function EscuelaPadres() {
  const { ref, inView } = useInView();
  return (
    <section ref={ref} data-dm="escuela" className="py-28" style={{background:'linear-gradient(135deg,#F0FDF9,#EFF6FF)'}}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid lg:grid-cols-2 gap-16 items-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 glass" style={{color:'#7ED7C1',border:'1px solid rgba(126,215,193,0.4)'}}>
              <Users className="w-4 h-4" />Escuela para padres
            </div>
            <h2 className="font-heading font-black text-4xl lg:text-5xl mb-4" style={{color:'var(--text)'}}>
              Padres más seguros, <span className="text-gradient">niños más felices.</span>
            </h2>
            <p className="text-lg leading-relaxed mb-8" style={{color:'var(--text-muted)'}}>Porque la mejor terapia empieza en casa. Te damos las herramientas para acompañar el desarrollo de tu hijo con confianza, amor y estrategias basadas en la ciencia.</p>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[{n:'3-6',u:'meses',l:'Duración'},{n:'1',u:'sesión/semana',l:'Frecuencia'},{n:'90',u:'minutos',l:'Por sesión'}].map((s,i) => (
                <div key={i} className="glass rounded-2xl p-4 text-center" style={{border:'1px solid rgba(126,215,193,0.3)'}}>
                  <div className="font-heading font-black text-2xl text-gradient">{s.n}</div>
                  <div className="text-xs mt-1" style={{color:'var(--text-muted)'}}>{s.u}</div>
                  <div className="text-xs font-medium" style={{color:'var(--text-muted)'}}>{s.l}</div>
                </div>
              ))}
            </div>
            <a href={`https://wa.me/${PHONE}?text=Hola,%20quiero%20información%20sobre%20la%20Escuela%20para%20Padres`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl"
              style={{background:'linear-gradient(135deg,#7ED7C1,#5bc4ae)'}}>
              Unirme al programa <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {['Técnicas de crianza positiva','Manejo de conductas difíciles','Comunicación efectiva con tus hijos','Establecimiento de rutinas y límites','Apoyo emocional y autocuidado parental','Red de apoyo entre familias'].map((item,i) => (
              <div key={i} className="glass rounded-2xl p-5 flex items-start gap-3" style={{border:'1px solid rgba(126,215,193,0.2)'}}>
                <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5" style={{background:'#7ED7C120'}}>
                  <CheckCircle className="w-4 h-4" style={{color:'#7ED7C1'}} />
                </div>
                <span className="text-sm font-medium leading-snug" style={{color:'var(--text)'}}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Blog() {
  const { ref, inView } = useInView();
  const [selectedPost, setSelectedPost] = useState<typeof BLOG_POSTS[0] | null>(null);
  return (
    <section id="blog" ref={ref} data-dm="section-light" className="py-28" style={{background:'var(--bg-subtle)'}}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 glass" style={{color:'#4F8CFF',border:'1px solid #4F8CFF30'}}>
              <BookOpen className="w-4 h-4" />Blog & recursos
            </div>
            <h2 className="font-heading font-black text-4xl lg:text-5xl" style={{color:'var(--text)'}}>
              Conocimiento para <span className="text-gradient">mejores padres</span>
            </h2>
            <p className="mt-3 max-w-xl" style={{color:'var(--text-muted)'}}>Información basada en evidencia científica para ayudarte a acompañar el desarrollo de tu hijo.</p>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-500 hover:text-blue-600 transition-colors whitespace-nowrap">
            Ver todos los artículos <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post,i) => (
            <article key={i}
              data-dm="blog-card" className={`group bg-white rounded-3xl overflow-hidden border border-slate-100 card-shadow hover:card-shadow-hover transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{transitionDelay:`${i * 80}ms`}}
              onClick={() => setSelectedPost(post)}>

              {/* Card header */}
              <div className="h-36 flex items-center justify-center relative overflow-hidden flex-shrink-0"
                style={{background:`linear-gradient(135deg,${post.color}18,${post.color}05)`}}>
                <BookOpen className="w-14 h-14 opacity-15" style={{color:post.color}} />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white" style={{background:post.color}}>{post.cat}</div>
                <div className="absolute top-3 right-3 flex items-center gap-1 text-xs text-slate-500 bg-white/80 rounded-full px-2 py-1">
                  <Clock className="w-3 h-3" />{post.read}
                </div>
              </div>

              {/* Card body */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-heading font-bold text-base mb-2 group-hover:text-blue-500 transition-colors leading-snug" style={{color:'var(--text)'}}>{post.title}</h3>
                <p className="text-xs leading-relaxed mb-4" style={{color:'var(--text-muted)'}}>{post.excerpt}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {post.tags.map((tag,ti) => (
                    <span key={ti} className="px-2 py-0.5 rounded-full text-xs font-medium" style={{background:`${post.color}15`,color:post.color}}>{tag}</span>
                  ))}
                </div>

                {/* Highlights preview */}
                <div className="space-y-1.5 mb-4">
                  {post.highlights.slice(0,3).map((h,hi) => (
                    <div key={hi} className="flex items-start gap-2">
                      <div className="w-4 h-4 rounded-full flex-shrink-0 mt-0.5 flex items-center justify-center" style={{background:`${post.color}20`}}>
                        <CheckCircle className="w-2.5 h-2.5" style={{color:post.color}} />
                      </div>
                      <span className="text-xs leading-snug" style={{color:'var(--text-muted)'}}>{h}</span>
                    </div>
                  ))}
                  {post.highlights.length > 3 && (
                    <p className="text-xs pl-6" style={{color:'var(--text-faint)'}}>+{post.highlights.length - 3} señales más...</p>
                  )}
                </div>

                {/* Source & CTA */}
                <div data-dm="divider" className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs" style={{color:'var(--text-faint)'}}>{post.date}</span>
                  <span className="text-xs font-semibold flex items-center gap-1 transition-transform group-hover:translate-x-1" style={{color:post.color}}>
                    Leer más <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Source note */}
        <p className="text-center text-xs mt-8" style={{color:'var(--text-faint)'}}>
          Información basada en fuentes como Child Mind Institute, Mayo Clinic, KidsHealth Nemours y Academia Americana de Pediatría.
        </p>
      </div>
      {selectedPost && <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />}
    </section>
  );
}

function CTA() {
  const { ref, inView } = useInView();
  return (
    <section ref={ref} className="py-28 relative overflow-hidden" style={{background:'linear-gradient(135deg,#0F172A,#1E293B)'}}>
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-15 animate-float" style={{background:'radial-gradient(circle,#4F8CFF,transparent 70%)'}} />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-10 animate-float-delayed" style={{background:'radial-gradient(circle,#7ED7C1,transparent 70%)'}} />
      <div className={`relative z-10 max-w-4xl mx-auto px-6 text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-8" style={{color:'#7ED7C1',background:'rgba(126,215,193,0.1)',border:'1px solid rgba(126,215,193,0.3)'}}>
          <Sparkles className="w-4 h-4" />Da el primer paso hoy
        </div>
        <h2 className="font-heading font-black text-4xl lg:text-6xl text-white mb-6 leading-tight">
          Tu hijo merece desarrollar{' '}
          <span style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>todo su potencial.</span>
        </h2>
        <p className="text-slate-400 text-xl mb-10 max-w-2xl mx-auto">Agenda una evaluación y recibe orientación profesional de nuestros especialistas. Sin listas de espera largas.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={`https://wa.me/${PHONE}?text=Hola,%20deseo%20agendar%20una%20evaluación%20para%20mi%20hijo`} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-2xl text-white font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)',boxShadow:'0 10px 40px rgba(79,140,255,0.4)'}}>
            <MessageCircle className="w-6 h-6" />Agendar por WhatsApp
          </a>
          <a href={`tel:+${PHONE}`}
            className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-2xl font-semibold text-lg glass transition-all duration-300 hover:scale-105"
            style={{color:'white',border:'1px solid rgba(255,255,255,0.2)'}}>
            <Phone className="w-6 h-6" />Llamar ahora
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contacto" className="bg-slate-900 text-slate-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{background:'linear-gradient(135deg,#4F8CFF,#7ED7C1)'}}><Brain className="w-5 h-5 text-white" /></div>
              <span className="font-heading font-bold text-xl text-white">Neuro<span style={{color:'#4F8CFF'}}>Kids</span></span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{color:'var(--footer-text)'}}>Impulsamos el potencial de cada niño mediante terapias especializadas basadas en evidencia científica.</p>
            <div className="flex gap-3">
              {[{Icon:Share2,label:'Instagram'},{Icon:Globe,label:'Facebook'},{Icon:Link,label:'YouTube'}].map(({Icon,label}) => (
                <a key={label} href="#" aria-label={label} data-dm="footer-social" className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-blue-500/20 flex items-center justify-center transition-all duration-300 hover:scale-110"><Icon className="w-4 h-4" /></a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Servicios</h4>
            <ul className="space-y-2 text-sm">
              {['Psicología Infantil','Terapia de Lenguaje','Terapia Ocupacional','Estimulación Temprana','TDAH & TEA','Escuela para Padres'].map(s => (
                <li key={s}><a href="#servicios" className="hover:text-blue-400 transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Información</h4>
            <ul className="space-y-2 text-sm">
              {['Sobre nosotros','Nuestro equipo','Blog & recursos','Testimonios','Proceso terapéutico','Política de privacidad'].map(s => (
                <li key={s}><a href="#" className="hover:text-blue-400 transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Contacto</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3"><MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-400" /><span>Av. Principal 123, Moquegua, Perú</span></div>
              <div className="flex items-center gap-3"><Phone className="w-4 h-4 flex-shrink-0 text-blue-400" /><a href={`tel:+${PHONE}`} className="hover:text-blue-400 transition-colors">{PHONE_DISPLAY}</a></div>
              <div className="flex items-center gap-3"><Mail className="w-4 h-4 flex-shrink-0 text-blue-400" /><a href="mailto:info@neurokids.pe" className="hover:text-blue-400 transition-colors">info@neurokids.pe</a></div>
              <div className="flex items-start gap-3"><Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-400" /><div><div>Lun–Vie: 8:00 AM – 6:00 PM</div><div>Sáb: 8:00 AM – 1:00 PM</div></div></div>
            </div>
            <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold transition-all duration-300 hover:scale-105"
              style={{background:'linear-gradient(135deg,#25D366,#1eab52)'}}>
              <MessageCircle className="w-4 h-4" />WhatsApp
            </a>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden mb-8 h-48 flex items-center justify-center bg-slate-800">
          <div className="text-center">
            <MapPin className="w-8 h-8 text-blue-400 mx-auto mb-2" />
            <p className="text-sm text-slate-500">NeuroKids · Moquegua, Perú</p>
            <a href="https://maps.google.com/?q=Moquegua+Peru" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:text-blue-300 mt-1 inline-block">Ver en Google Maps →</a>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2025 NeuroKids. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-400 transition-colors">Política de privacidad</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Términos y condiciones</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Proceso />
      <Services />
      <WhyUs />
      <Technology />
      <Team />
      <Testimonials />
      <EscuelaPadres />
      <Blog />
      <CTA />
      <Footer />
      <FloatingContact />
    </main>
  );
}
