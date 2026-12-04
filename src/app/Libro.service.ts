import { Injectable } from '@angular/core';
import { LibroInterface } from './LibroArchive';

@Injectable({
  providedIn: 'root'
})
export class LibroService {
  private libros: LibroInterface[] = [
    {
      id: 1, name: 'Cien años de soledad',
      author: 'Gabriel García Márquez',
      price: 15.99,
      description: "La obra cumbre del realismo mágico y uno de los pilares de la literatura universal. A lo largo de siete generaciones, esta saga narra el nacimiento, el esplendor y la inevitable decadencia de la familia Buendía en el mítico pueblo de Macondo. Entre guerras civiles, amores imposibles, milagros cotidianos y tragedias cíclicas, García Márquez construye un universo fascinante donde la fantasía y la cruda realidad de América Latina se funden en una historia inolvidable sobre la memoria y la soledad.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3PCsP09lXVs0GNdcvovY0WFm5FIou-4tlY21-U5xbNg&s=10",
      section: 1
    },
    {
      id: 2, name: 'El Principito',
      author: 'Antoine de Saint-Exupéry',
      price: 9.59,
      description: "Mucho más que un cuento infantil, esta joya poética y filosófica invita a mirar el mundo con los ojos del corazón. A través del encuentro en el desierto entre un aviador varado y un pequeño príncipe llegado de un diminuto asteroide, la historia recorre planetas extraños y personajes absurdos para cuestionar las prioridades del mundo adulto. Una lectura emotiva y esencial sobre la amistad, el amor, la pérdida y todo aquello que suele ser invisible a los ojos.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeNyENRwidZrz4HwH3n1t231XO-yKZhOTJYejiK6qyeA&s=10",
      section: 1
    },
    {
      id: 3, name: '1984',
      author: 'George Orwell',
      price: 12.99,
      description: "En un mundo dividido por guerras perpetuas, el Gran Hermano lo observa todo y la Policía del Pensamiento castiga cualquier asomo de rebeldía. Winston Smith, un empleado encargado de reescribir la historia para que coincida con la versión oficial del Partido, comienza a cuestionar el sistema y a buscar un espacio de libertad prohibida. Esta novela visionaria, tan inquietante hoy como cuando se publicó, retrata los peligros de la vigilancia masiva, la manipulación del lenguaje y el control totalitario.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5ukGhQfNNae9gzuA52byuzNgZxsnehtLOOGXznlaq_Q&s=10",
      section: 1
    },
    {
      id: 4, name: 'Rebelión en la Granja',
      author: 'George Orwell',
      price: 8.98,
      description: "Cansados de los abusos de su dueño, los animales de la Granja Solariega se sublevan para fundar una sociedad basada en la igualdad y la justicia bajo una premisa clara: todos los animales son iguales. Sin embargo, a medida que los cerdos asumen el liderazgo, los ideales de la revolución comienzan a distorsionarse mediante la propaganda y el miedo. Una sátira política brillante, ágil y demoledora sobre cómo el poder absoluto puede corromper incluso las causas más nobles.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdNpUtgjIg2_h49jbwi3LEDdiptqGv5S7_6V8So7zEvw&s=10",
      section: 1
    },
    {
      id: 5, name: 'La Metamorfosis',
      author: 'Franz Kafka',
      price: 12.39,
      description: "Una mañana, tras un sueño intranquilo, el viajante de comercio Gregorio Samsa despierta en su cama convertido en un monstruoso insecto. Lejos de centrarse en el misterio de su transformación, esta obra maestra explora con crudeza el aislamiento, la culpa y la transformación de los vínculos familiares cuando alguien deja de ser útil. Un relato claustrofóbico y profundamente humano sobre la alienación en el mundo moderno y la fragilidad de la empatía.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQVaRJuVCPkytuqCXSSQmy1kl6bfrC4F22X2Uag_1bHP201cpV1dpIIsM&s=10",
      section: 1
    },
    {
      id: 6, name: 'Viaje al centro de la Tierra',
      author: 'Julio Verne',
      price: 9.99,
      description: "Tras descifrar un antiguo pergamino rúnico, el excéntrico profesor Lidenbrock emprende una audaz expedición científica junto a su escéptico sobrino Axel y el impasible guía Hans. Descendiendo por el cráter de un volcán islandés, el trío se adentra en las entrañas del planeta para descubrir océanos subterráneos, bosques de hongos gigantes y criaturas prehistóricas que se creían extintas. Una novela de aventuras trepidante que celebra la curiosidad científica y el espíritu de exploración.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdZmyLL_vuNw7AsIbCtc1Razi38d5Nrv7a7MXSUCn4ug&s=10",
      section: 1
    },
    {
      id: 7, name: 'El Lobo Estepario',
      author: 'Hermann Heese',
      price: 12.99,
      description: "Harry Haller es un intelectual solitario y atormentado que siente vivir atrapado entre dos naturalezas irreconciliables: la de un hombre culto y refinado, y la de un lobo solitario incapaz de adaptarse a las normas de la sociedad burguesa. Su vida da un giro radical cuando conoce a la enigmática Armanda, quien lo introduce en un mundo nocturno de música, placeres y autodescubrimiento. Una novela psicológica profunda sobre la crisis existencial y la búsqueda de la propia identidad.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwywdgI5V5pvDmYbO1Y1-6Pi1vhQqHqfyzoErQqcnPbl4Eq6Als3SKk7w&s=10",
      section: 1
    },
    {
      id: 8, name: 'El Retrato de Dorian Gray',
      author: 'Oscar Wilde',
      price: 10.49,
      description: "Fascinado por su propia hermosura y seducido por las ideas hedonistas de Lord Henry, el joven Dorian Gray formula un deseo fatal: mantener su juventud intacta para siempre mientras un retrato suyo carga con el paso del tiempo. A medida que Dorian se sumerge en una vida de excesos, manipulación y crueldad, su rostro conserva una inocencia angelical, pero la pintura oculta en su ático se transforma en el espejo monstruoso de su alma corrupta. Un clásico gótico cargado de ingenio, estética y suspenso moral.",
      image: "https://images.cdn2.buscalibre.com/fit-in/360x360/91/18/9118645bef1e527a3e1f14e7187ac89e.jpg",
      section: 1
    },
    {
      id: 9, name: 'El Extranjero',
      author: 'Albert Camus',
      price: 17.16,
      description: "Tras recibir la noticia de la muerte de su madre, Meursault asiste al funeral sin mostrar una sola lágrima, sumido en una aparente indiferencia emocional hacia todo lo que lo rodea. Poco después, un crimen absurdo cometido bajo el sol cegador de Argelia lo lleva a enfrentar un juicio en el que será condenado no tanto por sus actos, sino por su incapacidad de fingir los sentimientos que la sociedad exige. Una obra fundamental del existencialismo sobre el absurdo de la vida y la honestidad radical.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRREr6RmReqxG1eajwA1pjO-z17_dZrgXbLW7JYEEFdflGLYuibj-YvQpOd&s=10",
      section: 1
    },
    {
      id: 10, name: 'Un Mundo Feliz',
      author: 'Aldous Huxley',
      price: 12.39,
      description: "En un futuro donde la estabilidad social se ha alcanzado a costa de la libertad individual, la humanidad vive condicionada desde su nacimiento. En este mundo tecnológicamente avanzado, el dolor, la familia y las emociones profundas han sido erradicados, reemplazados por el consumo constante, el placer inmediato y el soma, una droga diseñada para garantizar una felicidad artificial permanente.",
      image: "https://m.media-amazon.com/images/I/81gorDLojAL._SY425_.jpg",
      section: 1
    },
    {
      id: 11, name: 'Orgullo y Prejuicio',
      author: 'Jane Austen',
      price: 19.49,
      description: "Publicada en 1813, la novela más célebre de Jane Austen es una brillante comedia de costumbres y una aguda crítica social sobre las apariencias, el estatus y la presión económica de la época. A través de diálogos chispeantes y malentendidos memorables, ambos protagonistas deberán superar sus propios defectos para descubrir que las primeras impresiones rara vez cuentan toda la verdad.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMlpDDZioQDS-bKo9oPN6PXBFwG6Ky9mo8EN9ld7NDpaGgrelDuO4BGmc&s=10",
      section: 1
    },
    {
      id: 12, name: 'Crimen y Castigo',
      author: 'Fiódor Dostoyevski',
      price: 18.99,
      description: "En las sombrías calles del San Petersburgo del siglo XIX, Rodión Raskólnikov, un brillante pero empobrecido exestudiante, concibe una peligrosa teoría: los seres extraordinarios tienen derecho a transgredir la ley moral por un bien mayor. Convencido de estar por encima de las normas comunes, comete un brutal asesinato que desata un implacable tormento psicológico. Publicada en 1866, la obra cumbre de Fiódor Dostoyevski es un intenso thriller psicológico y una profunda exploración de la culpa, la redención y la moral humana.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ895XgsvkIeElf39BzzG9z0laB-Y_Xia3wiqOzLgisaJzvILmhOhxu5Z1&s=10",
      section: 1
    },
    {
      id: 13, name: 'Lolita',
      author: 'Vladimir Nabokov',
      price: 27.96,
      description: "Humbert Humbert, un culto y refinado profesor europeo de mediana edad, queda irremediablemente obsesionado con Dolores Haze, una niña de doce años a quien él bautiza como Lolita. Para mantenerse cerca de ella, Humbert se casa con la madre de la menor, desencadenando una serie de acontecimientos perturbadores que los llevarán a emprender un largo y tormentoso viaje por las carreteras de Estados Unidos. Publicada en 1955, la novela más célebre y controvertida de Vladimir Nabokov es una obra maestra de la prosa moderna. Narrada desde la mente manipuladora de su protagonista, la historia desafía al lector al envolver una trama oscura y moralmente compleja en un lenguaje hipnótico y brillante.",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/57/Lolita_1955.JPG?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original",
      section: 2
    },
    {
      id: 14, name: 'Don Quijote de la Mancha',
      author: 'Miguel de Cervantes',
      price: 21.51,
      description: "En un lugar de La Mancha, Alonso Quijano, un hidalgo obsesionado con los libros de caballerías, pierde la razón y decide convertirse en caballero andante bajo el nombre de Don Quijote. Acompañado de su fiel y pragmático escudero, Sancho Panza, recorre los caminos de España dispuesto a desfacer entuertos, defender a los débiles y ganar el amor de su idealizada Dulcinea, enfrentándose a gigantes que en realidad son molinos de viento.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-nzPBpjjvQMkJDP2AAzo0vvUaaU9KWAYsa5EGsJjZmw&s=10",
      section: 2
    },
    {
      id: 15, name: 'El Proceso',
      author: 'Franz Kafka',
      price: 10.49,
      description: "La mañana de su trigésimo cumpleaños, Josef K., un respetado empleado de banca, es arrestado en su propia habitación sin haber cometido delito alguno ni recibir explicación sobre los cargos en su contra. A partir de ese momento, se ve atrapado en un laberinto judicial absurdo, opaco e interminable, donde los tribunales operan en desvanes ocultos y la culpa parece asumirse de antemano.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYe_0SQwGORs7YlZY0DUoYoDQhOoiyIalBUtT9Api_XQ&s=10",
      section: 2
    },
    {
      id: 16, name: 'Hamlet',
      author: 'William Shakespeare',
      price: 16.46,
      description: "Tras la repentina muerte del rey de Dinamarca y el apresurado matrimonio de su madre con su tío Claudio, el joven príncipe Hamlet recibe la visita del espectro de su padre, quien le revela una terrible verdad: fue asesinado por su propio hermano para usurpar el trono. Consumido por el dolor, la duda y el deseo de justicia, Hamlet finge locura mientras planea una venganza que arrastrará a toda la corte hacia la tragedia.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS28TUx844Tumy4oOgU_qU6eKrihgVBw3wua0UhzCk4ig&s=10",
      section: 2
    },
    {
      id: 17, name: 'La Odisea',
      author: 'Homero',
      price: 12.99,
      description: "Tras la caída de Troya, Odiseo inicia un peligroso viaje de diez años para volver a Ítaca junto a su esposa Penélope y su hijo Telémaco. En el camino enfrenta la ira de Poseidón y supera pruebas míticas como el cíclope Polifemo, las sirenas, Circe y el inframundo usando su astucia e ingenio. Atribuida a Homero y compuesta hacia el siglo VIII a. C., esta epopeya fundacional de la literatura occidental explora la perseverancia, la lealtad y el anhelo de regresar a casa.",
      image: "https://m.media-amazon.com/images/I/61YUYPYlkzL.jpg",
      section: 2
    },
    {
      id: 18, name: 'El Guardián Entre el Centeno',
      author: 'J.D. Salinger',
      price: 5.99,
      description: "Tras ser expulsado de su internado justo antes de Navidad, Holden Caulfield, un adolescente rebelde y desilusionado de dieciséis años, decide deambular solo por las calles de Nueva York antes de regresar a casa. A través de sus encuentros con antiguos conocidos, desconocidos y su querida hermana menor Phoebe, Holden observa con mordaz sarcasmo la hipocresía del mundo adulto mientras intenta aferrarse a la inocencia de la infancia. Publicada en 1951, la célebre novela de J. D. Salinger es un retrato íntimo e inolvidable sobre la angustia juvenil, la soledad y la búsqueda de identidad.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7YCeRX4GeRV8HAfm2CTOb1q48QR9xNwmTiOUNgv8ndw&s=10",
      section: 2
    },
    {
      id: 19, name: 'Matar a un Risueñor',
      author: 'Harper Lee',
      price: 16.02,
      description: "En un pequeño pueblo de Alabama marcado por la Gran Depresión y el racismo, Scout Finch narra su infancia junto a su hermano Jem y su padre Atticus, un abogado íntegro que acepta defender a Tom Robinson, un hombre negro acusado injustamente de un delito grave. Mientras el juicio divide a la comunidad, los niños descubren la crueldad de los prejuicios y el verdadero valor de la empatía.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCyxnmuEcq3gMJzgSxeG2LtbOblJ-bCSVlvVPeRCDMrg&s=10",
      section: 2
    },
    {
      id: 20, name: 'La Divina Comedia',
      author: 'Dante Alighieri',
      price: 16.75,
      description: "Guiado por el poeta romano Virgilio y más tarde por su amada Beatriz, Dante emprende un fascinante viaje espiritual a través del Infierno, el Purgatorio y el Paraíso para alcanzar la redención y contemplar la luz divina. A lo largo de los nueve círculos infernales, las terrazas de purificación y las esferas celestiales, el protagonista dialoga con figuras históricas y mitológicas mientras reflexiona sobre el pecado, la justicia y el destino del alma humana.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThM7EAsJsFfuCb7L3rsoZjimNDNeB9aGOFMsrcPyuBEw&s=10",
      section: 2
    },
    {
      id: 21, name: 'El Conde de Montecristo',
      author: 'Alexandre Dumas',
      price: 47.99,
      description: "Traicionado por amigos envidiosos y un magistrado corrupto, el joven marinero Edmundo Dantés es encarcelado injustamente en el temible castillo de If el día de su boda. Tras catorce años de cautiverio, logra escapar gracias a la ayuda de un sabio compañero de prisión que además le revela la ubicación de un inmenso tesoro oculto. Convertido en el misterioso y acaudalado Conde de Montecristo, regresa a París para ejecutar una minuciosa y implacable venganza contra quienes destruyeron su vida. Publicada en 1844, la novela más célebre de Alejandro Dumas es una apasionante historia de aventura, justicia y redención.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw9tOt5mIOHeuKa1qZGNa8wRdb6lfn4UpdJjUkA1hXVQ&s=10",
      section: 3
    },
    {
      id: 22, name: 'Cumbres Borrascosas',
      author: 'Emily Jane Bronte͏̈',
      price: 15.15,
      description: "En los salvajes páramos de Yorkshire, la llegada de Heathcliff, un niño huérfano adoptado por la familia Earnshaw, desata una pasión destructiva que marcará a dos generaciones. Su intenso y tormentoso vínculo con Catherine Earnshaw se transforma en obsesión y sed de venganza cuando el orgullo y las diferencias sociales los separan, arrastrando a las familias de Cumbres Borrascosas y la Granja de los Tordos hacia una espiral de rencor y tragedia.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA2Ii9S4uYvzucIGyt05vtf9ol5TTqkXgIenLq6nkOZQ&s=10",
      section: 3
    },
    {
      id: 23, name: 'Los Miserables',
      author: 'Victor Hugo',
      price: 16.99,
      description: "En la Francia del siglo XIX, Jean Valjean cumple diecinueve años de prisión por robar una hogaza de pan y, tras ser liberado, busca redimirse gracias a la compasión de un obispo. Convertido en un hombre honrado y protector de la pequeña Cosette, debe huir constantemente de Javert, un implacable inspector de policía obsesionado con la ley estricta, mientras París arde entre la miseria social y las barricadas revolucionarias. Publicada en 1862, la obra cumbre de Victor Hugo es un monumental retrato sobre la justicia, la gracia, el sacrificio y la dignidad humana, ideal para lectores que buscan historias épicas y profundamente conmovedoras.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9SEexXn3s_3N0Rcen4bcY0RfiGB1tU7qlUr792ha3vQ&s=10",
      section: 3
    },
    {
      id: 24, name: 'El Señor de los Anillos',
      author: 'J. R. R. Tolkien',
      price: 28.95,
      description: "En la Tierra Media, el joven hobbit Frodo Bolsón hereda el Anillo Único, un artefacto de poder absoluto creado por el Señor Oscuro Sauron para dominar el mundo. Acompañado por la Comunidad del Anillo —integrada por hobbits, hombres, un elfo, un enano y el mago Gandalf—, Frodo emprende una peligrosa travesía hacia las grietas del Monte del Destino en Mordor para destruir la joya antes de que caiga en manos de su creador.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtro82jEy9Wjoo2kXDVIkY8Q-sh67FvaPadCHfCsgu6Q&s=10",
      section: 3
    }
  ];

  getLibros(): LibroInterface[] {
    return this.libros;
  }
}
