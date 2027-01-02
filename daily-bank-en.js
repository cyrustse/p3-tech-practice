// Complete HK EMI English translations for all 150 Primary 3 Tech & Coding Daily Bank questions (tb1–tb150)
import { DAILY_BANK } from './daily-bank.js';
import { getLang } from './i18n.js';

const T1 = 'Computational Thinking & Algorithms';
const T2 = 'Block Coding Basics';
const T3 = 'Computer Hardware & Software';
const T4 = 'Cyber Safety & Digital Literacy';
const T5 = 'Smart Living & STEM';

export const DAILY_BANK_EN_MAP = {
  // ==================== Theme 1: Computational Thinking & Algorithms (tb1–tb30) ====================
  tb1: {
    topic: T1,
    prompt: 'In computer science, what do we call breaking a big, complex task into smaller, easier steps?',
    options: ['Decomposition', 'Random guessing', 'Deleting files', 'Zooming in'],
    answer: 'Decomposition',
    explanation: 'Decomposition is a core pillar of computational thinking — splitting a big problem into smaller parts makes it much easier to solve.'
  },
  tb2: {
    topic: T1,
    prompt: 'Which description best explains the meaning of an "Algorithm"?',
    options: [
      'A clear, step-by-step set of instructions for completing a task',
      'A computer monitor',
      'The name of a computer game',
      'A cable used to connect to the Internet'
    ],
    answer: 'A clear, step-by-step set of instructions for completing a task',
    explanation: 'An algorithm is like a recipe or instruction manual that clearly lists every step and its order.'
  },
  tb3: {
    topic: T1,
    prompt: 'Look at the number pattern: 2, 4, 6, 8, (?), 12. Which number belongs in the brackets?',
    options: ['10', '9', '11', '14'],
    answer: '10',
    explanation: 'Each number increases by 2, so 8 + 2 = 10. Pattern recognition is an essential computational thinking skill.'
  },
  tb4: {
    topic: T1,
    prompt: 'Look at the symbol pattern: ⭐🌙☀️⭐🌙☀️⭐(?). Which symbol comes next?',
    options: ['🌙', '⭐', '☀️', '☁️'],
    answer: '🌙',
    explanation: 'The pattern repeats in groups of three ("⭐🌙☀️"), so 🌙 always comes right after ⭐.'
  },
  tb5: {
    topic: T1,
    prompt: 'A robot is facing North. After executing one "Turn Right (90°)" command, which direction does it face?',
    options: ['East', 'West', 'South', 'North'],
    answer: 'East',
    explanation: 'Going clockwise (North → East → South → West), turning right 90° from North faces East.'
  },
  tb6: {
    topic: T1,
    prompt: 'A robot is facing East. After executing "Turn Right (90°)" twice in a row, which direction does it face?',
    options: ['West', 'South', 'North', 'East'],
    answer: 'West',
    explanation: 'From East, one right turn faces South, and a second right turn faces West (a 180° turn).'
  },
  tb7: {
    topic: T1,
    prompt: 'A robot is facing South. After executing one "Turn Left (90°)" command, which direction does it face?',
    options: ['East', 'West', 'North', 'South'],
    answer: 'East',
    explanation: 'Going anticlockwise (North → West → South → East), turning left 90° from South faces East.'
  },
  tb8: {
    topic: T1,
    prompt: 'Which sequence of steps for getting ready for school is the most logical?',
    options: [
      'Brush teeth & wash face → Put on uniform → Eat breakfast → Pack bag & leave',
      'Pack bag & leave → Brush teeth & wash face → Put on uniform → Eat breakfast',
      'Eat breakfast → Leave home → Put on uniform → Brush teeth & wash face',
      'Put on uniform → Pack bag & leave → Brush teeth & wash face → Eat breakfast'
    ],
    answer: 'Brush teeth & wash face → Put on uniform → Eat breakfast → Pack bag & leave',
    explanation: 'Sequence is crucial — if steps are out of order, the task cannot be completed properly.'
  },
  tb9: {
    topic: T1,
    prompt: 'On a grid map, a robot starts at (0, 0), moves 3 squares right, and then 2 squares up. How many squares did it move in total?',
    options: ['5 squares', '3 squares', '6 squares', '2 squares'],
    answer: '5 squares',
    explanation: 'Moving 3 squares right plus 2 squares up gives a total of 3 + 2 = 5 squares.'
  },
  tb10: {
    topic: T1,
    prompt: 'Arranging 4 books of different colours from thinnest to thickest is an example of which information processing task?',
    options: ['Sorting', 'Encryption', 'Printing', 'Backup'],
    answer: 'Sorting',
    explanation: 'Arranging items neatly according to a rule such as size, thickness, or order is called "Sorting".'
  },
  tb11: {
    topic: T1,
    prompt: 'Look at the number pattern: 5, 10, 15, 20, (?), 30. What is the missing number?',
    options: ['25', '22', '24', '28'],
    answer: '25',
    explanation: 'This sequence increases by 5 each time, so 20 + 5 = 25.'
  },
  tb12: {
    topic: T1,
    prompt: 'If "all squares have 4 equal sides" and Shape A is a square, which conclusion must be true?',
    options: ['Shape A has 4 equal sides', 'Shape A has 3 sides', 'Shape A is a circle', 'Shape A must be red'],
    answer: 'Shape A has 4 equal sides',
    explanation: 'By logical deduction, since every square has 4 equal sides, Square A must also have 4 equal sides.'
  },
  tb13: {
    topic: T1,
    prompt: 'When designing steps to make a cup of hot chocolate, which step must come BEFORE "pour in hot water and stir"?',
    options: [
      'Put chocolate powder into the cup',
      'Wash and put away the cup',
      'Finish drinking the hot chocolate',
      'Recycle the empty box'
    ],
    answer: 'Put chocolate powder into the cup',
    explanation: 'Algorithms depend on correct order: you must add the powder first before pouring hot water and stirring.'
  },
  tb14: {
    topic: T1,
    prompt: 'What does "Abstraction" mean in computational thinking?',
    options: [
      'Keeping the key details while ignoring unimportant details',
      'Copying down every tiny detail',
      'Colouring a picture completely black',
      'Restarting the computer'
    ],
    answer: 'Keeping the key details while ignoring unimportant details',
    explanation: 'For example, an MTR map shows stations and interchanges clearly while leaving out winding street details — that is abstraction.'
  },
  tb15: {
    topic: T1,
    prompt: 'A robot is facing West and wants to face North. Which single turn command is the shortest way?',
    options: ['Turn right once', 'Turn left once', 'Turn right 3 times', 'No turn needed'],
    answer: 'Turn right once',
    explanation: 'Clockwise order is West → North, so turning right once is the fastest and shortest way.'
  },
  tb16: {
    topic: T1,
    prompt: 'You want to guess a secret number from 1 to 10 in the fewest tries (the computer tells you "too high" or "too low"). What is the smartest first guess?',
    options: ['5', '1', '10', '2'],
    answer: '5',
    explanation: 'Guessing the middle number (Binary Search) eliminates half of the remaining numbers in one go!'
  },
  tb17: {
    topic: T1,
    prompt: 'Look at the pattern: 1, 3, 5, 7, (?), 11. Which number goes in the brackets?',
    options: ['9', '8', '10', '12'],
    answer: '9',
    explanation: 'These are consecutive odd numbers increasing by 2 each time, so 7 + 2 = 9.'
  },
  tb18: {
    topic: T1,
    prompt: 'Rule: "If it rains today, bring an umbrella; otherwise, wear a sun hat." Today is sunny with no rain. What should you do?',
    options: ['Wear a sun hat', 'Bring an umbrella', 'Bring both an umbrella and a raincoat', 'Stay in bed all day'],
    answer: 'Wear a sun hat',
    explanation: 'In an "If... Otherwise..." (If-Else) condition, when the condition is false (no rain), we follow the "otherwise" branch.'
  },
  tb19: {
    topic: T1,
    prompt: 'A robot walks 4 steps forward along a straight path and then 1 step backward. How many steps is it from the starting point?',
    options: ['3 steps', '5 steps', '4 steps', '2 steps'],
    answer: '3 steps',
    explanation: 'Moving 4 steps forward then 1 step back leaves a net distance of 4 − 1 = 3 steps.'
  },
  tb20: {
    topic: T1,
    prompt: 'Look at the code pattern: A1, B2, C3, D4, (?). What comes next?',
    options: ['E5', 'D5', 'E4', 'F6'],
    answer: 'E5',
    explanation: 'The letter advances in alphabetical order (A→B→C→D→E) and the number increases by 1 (1→2→3→4→5), giving E5.'
  },
  tb21: {
    topic: T1,
    prompt: 'Which of the following is the best example of "Pattern Recognition"?',
    options: [
      'Noticing that P.E. lessons always fall on Mondays, Wednesdays, and Fridays',
      'Forgetting to bring a textbook to school',
      'Drawing a random squiggly line',
      'Opening a pencil case'
    ],
    answer: 'Noticing that P.E. lessons always fall on Mondays, Wednesdays, and Fridays',
    explanation: 'Spotting repeating rules or shared features in information is called "Pattern Recognition".'
  },
  tb22: {
    topic: T1,
    prompt: 'A robot runs: "Forward 2 → Turn right → Forward 2 → Turn right → Forward 2 → Turn right → Forward 2 → Turn right". What shape is its path?',
    options: ['Square', 'Triangle', 'Circle', 'Straight line'],
    answer: 'Square',
    explanation: 'Walking 4 equal sides with a 90° right turn after each forms a square.'
  },
  tb23: {
    topic: T1,
    prompt: 'There are three boxes: the red box is heavier than the blue box, and the blue box is heavier than the green box. Which box is the lightest?',
    options: ['Green box', 'Red box', 'Blue box', 'All weigh the same'],
    answer: 'Green box',
    explanation: 'From heaviest to lightest: Red > Blue > Green, so the green box is the lightest.'
  },
  tb24: {
    topic: T1,
    prompt: 'In a flowchart, what do the arrows (→) connecting the boxes represent?',
    options: ['The direction and order in which steps run', 'The computer battery level', 'The colour of an image', 'The font size'],
    answer: 'The direction and order in which steps run',
    explanation: 'Flowchart arrows clearly show which step comes next in the algorithm.'
  },
  tb25: {
    topic: T1,
    prompt: 'To organise a class Christmas party, you divide the work into three teams: "Decorations", "Food", and "Games". Which thinking skill is this?',
    options: ['Decomposition', 'Rote memorisation', 'Random guessing', 'Deleting data'],
    answer: 'Decomposition',
    explanation: 'Splitting a big event into smaller independent sub-tasks is a classic example of Decomposition.'
  },
  tb26: {
    topic: T1,
    prompt: 'A robot stands at Row 2, Column 1 on a grid. After moving 1 square UP, where will it be?',
    options: ['Row 1, Column 1', 'Row 3, Column 1', 'Row 2, Column 2', 'Row 1, Column 2'],
    answer: 'Row 1, Column 1',
    explanation: 'Moving up 1 square reduces the row number by 1 (2 − 1 = 1) while the column stays at 1.'
  },
  tb27: {
    topic: T1,
    prompt: 'Look at the sequence: 20, 18, 16, 14, (?), 10. What number belongs in the brackets?',
    options: ['12', '13', '11', '15'],
    answer: '12',
    explanation: 'This countdown decreases by 2 each time, so 14 − 2 = 12.'
  },
  tb28: {
    topic: T1,
    prompt: 'Rule: "80 marks or above = Gold Medal; 60–79 = Silver Medal; below 60 = Keep Trying." What do you get if you score 80 marks?',
    options: ['Gold Medal', 'Silver Medal', 'Keep Trying', 'Bronze Medal'],
    answer: 'Gold Medal',
    explanation: '"80 marks or above" includes 80 itself, so a score of 80 earns the Gold Medal.'
  },
  tb29: {
    topic: T1,
    prompt: 'A list of instructions repeats "Clap once" 5 times. How can we write it more neatly and concisely?',
    options: ['Repeat 5 times: Clap once', 'Write "Clap once" only once', 'Delete the clap instruction', 'Repeat 1 time: Clap once'],
    answer: 'Repeat 5 times: Clap once',
    explanation: 'Using a Repeat (Loop) structure simplifies repeated steps and makes algorithms shorter and clearer.'
  },
  tb30: {
    topic: T1,
    prompt: 'When finding the shortest route from school to the library on a map, what should you compare between routes?',
    options: ['Total steps or total distance', 'Colours of shops along the street', 'The temperature that day', 'The number of letters in street names'],
    answer: 'Total steps or total distance',
    explanation: 'To find the shortest path, focus on total steps or distance and ignore irrelevant details.'
  },

  // ==================== Theme 2: Block Coding Basics (tb31–tb60) ====================
  tb31: {
    topic: T2,
    prompt: 'In Scratch block coding, which block is most commonly used to start running a program?',
    options: ['When green flag clicked', 'When mouse shuts down', 'Stop all', 'Hide sprite'],
    answer: 'When green flag clicked',
    explanation: '"When green flag clicked" is the most common Event block — clicking the green flag on the stage starts the script.'
  },
  tb32: {
    topic: T2,
    prompt: 'In block coding, what type of programming structure is a "Repeat 10" block?',
    options: ['Loop', 'Delete', 'Print', 'Save'],
    answer: 'Loop',
    explanation: 'A "Repeat" block runs the blocks inside it a specified number of times — this is called a "Loop".'
  },
  tb33: {
    topic: T2,
    prompt: 'When a program does not behave as expected, what do we call finding and fixing the error?',
    options: ['Debugging', 'Copying', 'Downloading', 'Charging'],
    answer: 'Debugging',
    explanation: 'Errors in code are called bugs, and checking and fixing them is called "Debugging".'
  },
  tb34: {
    topic: T2,
    prompt: 'In Scratch, which block category should you use to make the cat sprite move forward?',
    options: ['Motion', 'Sound', 'Variables', 'Sensing'],
    answer: 'Motion',
    explanation: 'Blocks that control movement and rotation, like "move 10 steps" and "turn 15 degrees", are in the Motion category.'
  },
  tb35: {
    topic: T2,
    prompt: 'A sprite runs "Repeat 4: move 10 steps". How many steps does it move in total?',
    options: ['40 steps', '14 steps', '10 steps', '4 steps'],
    answer: '40 steps',
    explanation: 'Moving 10 steps repeated 4 times equals 4 × 10 = 40 steps.'
  },
  tb36: {
    topic: T2,
    prompt: 'Which block category lets a sprite say "Hello!" on screen for 2 seconds?',
    options: ['Looks', 'Motion', 'Operators', 'Events'],
    answer: 'Looks',
    explanation: 'Speech bubbles, switching costumes, and changing size all belong to the "Looks" category.'
  },
  tb37: {
    topic: T2,
    prompt: 'In block coding, what type of structure is "If <touching edge> then <bounce>"?',
    options: ['Condition (Selection)', 'Sound playback', 'Backdrop switch', 'File saving'],
    answer: 'Condition (Selection)',
    explanation: 'An "If ... then ..." block checks whether a condition is true before running the action inside.'
  },
  tb38: {
    topic: T2,
    prompt: 'When you use a "Forever" loop block, how do the blocks inside it run?',
    options: [
      'They repeat continuously until the Stop button is clicked or the script stops',
      'They run only once and then stop',
      'They never run at all',
      'They run only 3 times'
    ],
    answer: 'They repeat continuously until the Stop button is clicked or the script stops',
    explanation: 'A "Forever" loop keeps repeating nonstop — great for continuously checking keys or animating backgrounds.'
  },
  tb39: {
    topic: T2,
    prompt: 'To make a sprite jump whenever the Space key is pressed, which block should go at the very top?',
    options: ['When [space] key pressed', 'When green flag clicked', 'Wait 1 second', 'Move 10 steps'],
    answer: 'When [space] key pressed',
    explanation: '"When [space] key pressed" is an Event block that triggers the script as soon as that key is pressed.'
  },
  tb40: {
    topic: T2,
    prompt: 'In Scratch, which category contains the block to play a "Meow" sound?',
    options: ['Sound', 'Motion', 'Control', 'Events'],
    answer: 'Sound',
    explanation: 'Playing sound effects and adjusting volume are found in the "Sound" category.'
  },
  tb41: {
    topic: T2,
    prompt: 'In an animation, why do we often put "wait 0.2 seconds" right after "next costume"?',
    options: [
      'To control the speed of costume changes so our eyes can see the animation clearly',
      'To shut down the computer',
      'To delete the sprite',
      'To turn the backdrop completely black'
    ],
    answer: 'To control the speed of costume changes so our eyes can see the animation clearly',
    explanation: 'Computers run extremely fast — adding a short "wait" block sets a smooth, natural animation pace.'
  },
  tb42: {
    topic: T2,
    prompt: 'What is the most common way to make a sprite look like it is walking across the Scratch stage?',
    options: [
      'Repeat "move" together with "next costume"',
      'Hide the sprite completely',
      'Keep clicking the Stop button',
      'Only rename the stage'
    ],
    answer: 'Repeat "move" together with "next costume"',
    explanation: 'Combining movement with alternating walking costumes creates a lively walking animation.'
  },
  tb43: {
    topic: T2,
    prompt: 'A student wrote blocks to make a sprite walk right, but nothing happened when clicking the green flag. What is the most likely cause?',
    options: [
      'The blocks were not snapped under "When green flag clicked"',
      'The monitor screen was too bright',
      'The mousepad was too dark',
      'The keyboard had no stickers'
    ],
    answer: 'The blocks were not snapped under "When green flag clicked"',
    explanation: 'Code blocks must be connected beneath an Event hat block (such as "When green flag clicked") to run.'
  },
  tb44: {
    topic: T2,
    prompt: 'In the Scratch coordinate system, what are the coordinates of the exact centre of the stage?',
    options: ['(0, 0)', '(100, 100)', '(-100, -100)', '(50, 0)'],
    answer: '(0, 0)',
    explanation: 'The centre of the Scratch stage is x = 0, y = 0, which makes positioning and resetting sprites easy.'
  },
  tb45: {
    topic: T2,
    prompt: 'On the Scratch stage, if you change a sprite’s x-coordinate by +50, which way does it move?',
    options: ['Right', 'Left', 'Up', 'Down'],
    answer: 'Right',
    explanation: 'The x-axis controls left and right: increasing x moves right, and decreasing x moves left.'
  },
  tb46: {
    topic: T2,
    prompt: 'On the Scratch stage, if you change a sprite’s y-coordinate by +30, which way does it move?',
    options: ['Up', 'Down', 'Left', 'Right'],
    answer: 'Up',
    explanation: 'The y-axis controls up and down: increasing y moves up, and decreasing y moves down.'
  },
  tb47: {
    topic: T2,
    prompt: 'In a block-coding game, what tool is used to store and update the "Score" or "Time Left"?',
    options: ['Variable', 'Backdrop', 'Costume', 'Mouse'],
    answer: 'Variable',
    explanation: 'A variable is like a labelled box that stores and updates values such as score, lives, or time.'
  },
  tb48: {
    topic: T2,
    prompt: 'In a maze game, why should you place a "go to start position" block right under "When green flag clicked"?',
    options: [
      'To ensure the sprite always resets to the starting point when replaying',
      'To stop the sprite from ever moving',
      'To delete the entire maze backdrop',
      'To make the score infinite'
    ],
    answer: 'To ensure the sprite always resets to the starting point when replaying',
    explanation: 'Initialising position and score at the start is good coding practice so the game replays cleanly every time.'
  },
  tb49: {
    topic: T2,
    prompt: 'A sprite has "Repeat 3: move 2 steps", but it only needs to move 4 steps in total. What is the best debug fix?',
    options: [
      'Change "Repeat 3" to "Repeat 2"',
      'Change "Repeat 3" to "Repeat 6"',
      'Delete "When green flag clicked"',
      'Hide the sprite'
    ],
    answer: 'Change "Repeat 3" to "Repeat 2"',
    explanation: 'Originally 3 × 2 = 6 steps; changing to Repeat 2 gives 2 × 2 = 4 steps, matching the target.'
  },
  tb50: {
    topic: T2,
    prompt: 'In Scratch, what does the "When this sprite clicked" block do?',
    options: [
      'Runs the blocks underneath when the user clicks that sprite with the mouse',
      'Shuts down the computer when pressing the power key',
      'Deletes all sprites at once',
      'Mutes the computer volume'
    ],
    answer: 'Runs the blocks underneath when the user clicks that sprite with the mouse',
    explanation: 'This Event block is ideal for interactive buttons, digital greeting cards, and click-to-score games.'
  },
  tb51: {
    topic: T2,
    prompt: 'To check if "Cat is touching Apple" inside an "If ... then ..." block, which category of block fits into the hexagon slot?',
    options: ['Sensing blocks', 'Sound blocks', 'Looks blocks', 'Backdrop blocks'],
    answer: 'Sensing blocks',
    explanation: 'Hexagonal Sensing blocks (such as "touching Apple?") are designed to snap into conditional slots.'
  },
  tb52: {
    topic: T2,
    prompt: 'Consider: "If <Score = 10> then <say \'You win!\'>". What happens when Score is 8?',
    options: ['It does not say "You win!"', 'It immediately says "You win!"', 'The computer crashes', 'Score resets to 0 automatically'],
    answer: 'It does not say "You win!"',
    explanation: 'Because 8 is not equal to 10, the condition is false, so the action inside is skipped.'
  },
  tb53: {
    topic: T2,
    prompt: 'To change the scene in a Scratch story (for example, from "Classroom" to "Playground"), what should you switch?',
    options: ['Backdrop', 'Computer mouse', 'Variable name', 'Speaker volume'],
    answer: 'Backdrop',
    explanation: 'Backdrops are the stage scenes — switching backdrops moves a story or game to a new setting.'
  },
  tb54: {
    topic: T2,
    prompt: 'A sprite is facing right (90°). After running "turn right 90 degrees" four times, which direction does it face?',
    options: ['Back to facing right (90°)', 'Facing left', 'Facing up', 'Facing down'],
    answer: 'Back to facing right (90°)',
    explanation: '90° × 4 = 360°, which is one full rotation back to the original direction.'
  },
  tb55: {
    topic: T2,
    prompt: 'Why is it better to test your program after writing each small part rather than waiting until everything is finished?',
    options: [
      'It is much easier to spot and fix bugs early',
      'It makes the monitor bigger',
      'You no longer need a mouse',
      'It makes the code ten times longer'
    ],
    answer: 'It is much easier to spot and fix bugs early',
    explanation: 'Step-by-step testing helps you pinpoint mistakes immediately before multiple bugs pile up.'
  },
  tb56: {
    topic: T2,
    prompt: 'In Scratch, what is the main purpose of the "Broadcast [message]" block?',
    options: [
      'To let one sprite signal other sprites or the stage to trigger actions',
      'To send the program to a TV station',
      'To pair Bluetooth headphones',
      'To increase screen brightness'
    ],
    answer: 'To let one sprite signal other sprites or the stage to trigger actions',
    explanation: 'Broadcasting works like sending a secret signal so multiple sprites can coordinate dialogues or events.'
  },
  tb57: {
    topic: T2,
    prompt: 'Which block resets the "Score" variable to 0 at the start of a game?',
    options: ['set [Score] to 0', 'change [Score] by 1', 'hide variable [Score]', 'delete sprite'],
    answer: 'set [Score] to 0',
    explanation: '"set [Score] to 0" assigns 0 directly, whereas "change [Score] by 1" adds 1 to the current value.'
  },
  tb58: {
    topic: T2,
    prompt: 'A sprite runs "Repeat 3: (move 1 step → clap once)". How many times does it clap in total?',
    options: ['3 times', '1 time', '6 times', '9 times'],
    answer: '3 times',
    explanation: 'It claps once per loop, repeated 3 times, so it claps 3 times in total.'
  },
  tb59: {
    topic: T2,
    prompt: 'What happens if "If touching wall then move -10 steps" is placed directly under "When green flag clicked" WITHOUT a "Forever" loop?',
    options: [
      'It checks only once at the instant the green flag is clicked, and ignores wall hits afterwards',
      'The sprite avoids walls forever automatically',
      'The wall disappears by itself',
      'Scratch automatically adds a loop'
    ],
    answer: 'It checks only once at the instant the green flag is clicked, and ignores wall hits afterwards',
    explanation: 'To detect collisions continuously during gameplay, place the If block inside a "Forever" loop.'
  },
  tb60: {
    topic: T2,
    prompt: 'How do you make two sprites start dancing at the exact same time when the green flag is clicked?',
    options: [
      'Add "When green flag clicked" and dance blocks to each sprite’s own script area',
      'Write the blocks on only one sprite and the other will copy it automatically',
      'Merge both sprites into the backdrop',
      'Press the computer power button twice'
    ],
    answer: 'Add "When green flag clicked" and dance blocks to each sprite’s own script area',
    explanation: 'Each sprite has its own script area; when both listen to "When green flag clicked", they start together.'
  },

  // ==================== Theme 3: Computer Hardware & Software (tb61–tb90) ====================
  tb61: {
    topic: T3,
    prompt: 'Which of the following is an "Input Device"?',
    options: ['Keyboard', 'Monitor', 'Printer', 'Speaker'],
    answer: 'Keyboard',
    explanation: 'A keyboard sends text and commands into the computer (input); the other three are output devices.'
  },
  tb62: {
    topic: T3,
    prompt: 'Which of the following is an "Output Device"?',
    options: ['Printer', 'Mouse', 'Microphone', 'Scanner'],
    answer: 'Printer',
    explanation: 'A printer outputs text and images from the computer onto paper.'
  },
  tb63: {
    topic: T3,
    prompt: 'Which component is called the "brain" of a computer because it performs calculations and processes instructions?',
    options: ['Central Processing Unit (CPU)', 'Mousepad', 'Power plug', 'Speaker'],
    answer: 'Central Processing Unit (CPU)',
    explanation: 'The CPU executes calculations and coordinates all parts of the computer, just like a brain.'
  },
  tb64: {
    topic: T3,
    prompt: 'Which of the following is "Software" rather than "Hardware"?',
    options: ['Word processor (e.g. Microsoft Word)', 'Keyboard', 'Computer monitor', 'USB flash drive'],
    answer: 'Word processor (e.g. Microsoft Word)',
    explanation: 'Hardware refers to physical parts you can touch; software refers to programs and apps running on the computer.'
  },
  tb65: {
    topic: T3,
    prompt: 'Which device should you use to record your voice into a computer for a reading assignment?',
    options: ['Microphone', 'Printer', 'Projector', 'Mouse'],
    answer: 'Microphone',
    explanation: 'A microphone is an audio input device that captures voice and sends it into the computer.'
  },
  tb66: {
    topic: T3,
    prompt: 'Why is a tablet’s touchscreen special?',
    options: ['It works as both an input and an output device', 'It only supports input', 'It only prints paper', 'It only charges the battery'],
    answer: 'It works as both an input and an output device',
    explanation: 'A touchscreen displays visuals (output) and detects finger taps and swipes (input).'
  },
  tb67: {
    topic: T3,
    prompt: 'Which component is mainly used for long-term storage of photos, homework, and videos?',
    options: ['Hard drive / Solid-State Drive (SSD)', 'Speaker', 'Mouse', 'Microphone'],
    answer: 'Hard drive / Solid-State Drive (SSD)',
    explanation: 'Hard drives and SSDs are storage devices that keep your files saved even after the computer is turned off.'
  },
  tb68: {
    topic: T3,
    prompt: 'What is the main role of RAM (Memory) inside a computer?',
    options: [
      'Temporarily holding running programs and active data',
      'Printing documents on paper',
      'Playing music aloud',
      'Cooling the computer case'
    ],
    answer: 'Temporarily holding running programs and active data',
    explanation: 'RAM acts like a desk workspace for active tasks; its contents clear when the computer powers off.'
  },
  tb69: {
    topic: T3,
    prompt: 'Which device turns a physical paper drawing into a digital image on your computer?',
    options: ['Scanner', 'Speaker', 'Headphones', 'Projector'],
    answer: 'Scanner',
    explanation: 'A scanner reads paper documents or drawings and converts them into digital images (an input device).'
  },
  tb70: {
    topic: T3,
    prompt: 'What do we call the ceiling-mounted classroom device that projects the computer screen onto a large white screen?',
    options: ['Projector', 'Scanner', 'Hard drive', 'Keyboard'],
    answer: 'Projector',
    explanation: 'A projector enlarges and outputs the computer display onto a big screen for the whole class to see.'
  },
  tb71: {
    topic: T3,
    prompt: 'What is the benefit of organising homework into "Folders" on a computer?',
    options: [
      'Similar files are grouped neatly so you can find them quickly later',
      'The computer finishes homework automatically',
      'The monitor screen grows larger',
      'Digital files turn into paper'
    ],
    answer: 'Similar files are grouped neatly so you can find them quickly later',
    explanation: 'Creating clear folders (e.g. "Chinese Homework", "Science Project") is great file management.'
  },
  tb72: {
    topic: T3,
    prompt: 'Which of the following is the clearest and easiest-to-find filename for a homework report?',
    options: ['2027_P3_Tech_GreenEnergy', '11111', 'New Document (1)', 'abc'],
    answer: '2027_P3_Tech_GreenEnergy',
    explanation: 'A descriptive filename with date, subject, and topic lets you identify the file at a glance.'
  },
  tb73: {
    topic: T3,
    prompt: 'What is the most convenient way to bring a digital assignment from a school computer home to continue working on it?',
    options: ['USB flash drive or cloud storage', 'Printer ink cartridge', 'Mousepad', 'Headphone cable'],
    answer: 'USB flash drive or cloud storage',
    explanation: 'A USB flash drive is easy to carry, and cloud storage lets you access files anywhere via the Internet.'
  },
  tb74: {
    topic: T3,
    prompt: 'What do we call core system software like Windows, macOS, and iPadOS that manages the whole computer or tablet?',
    options: ['Operating System (OS)', 'Drawing app', 'Music player', 'Computer virus'],
    answer: 'Operating System (OS)',
    explanation: 'An Operating System manages hardware and runs applications — it is essential system software.'
  },
  tb75: {
    topic: T3,
    prompt: 'Why should you develop the habit of clicking "Save" regularly while typing homework?',
    options: [
      'To avoid losing your work if the power cuts out or the app closes unexpectedly',
      'To make the keyboard light up',
      'To change font colours automatically',
      'To make the computer lighter'
    ],
    answer: 'To avoid losing your work if the power cuts out or the app closes unexpectedly',
    explanation: 'Unsaved edits stay only in temporary memory (RAM), so saving regularly protects your work.'
  },
  tb76: {
    topic: T3,
    prompt: 'If you accidentally delete a useful file from the desktop, where is the fastest place to restore it?',
    options: ['Recycle Bin / Trash', 'Control Panel', 'Calculator app', 'Sound settings'],
    answer: 'Recycle Bin / Trash',
    explanation: 'Deleted files normally go to the Recycle Bin / Trash first and can be restored as long as it has not been emptied.'
  },
  tb77: {
    topic: T3,
    prompt: 'Which behaviour shows good care for computer hardware in the computer room?',
    options: [
      'Keeping hands clean and dry, and typing gently on the keyboard',
      'Drinking fizzy drinks and eating snacks next to the keyboard',
      'Pulling the power cord hard to unplug it',
      'Poking the monitor screen hard with a ballpoint pen'
    ],
    answer: 'Keeping hands clean and dry, and typing gently on the keyboard',
    explanation: 'Liquids and crumbs damage keyboards and circuits; clean dry hands and gentle handling extend a computer’s lifespan.'
  },
  tb78: {
    topic: T3,
    prompt: 'What is the proper way to shut down a computer after finishing your work?',
    options: [
      'Save all files first, then choose "Shut Down" in the Operating System',
      'Pull the power plug straight out of the wall',
      'Turn off only the monitor and leave the computer running',
      'Tap the computer case until the lights go off'
    ],
    answer: 'Save all files first, then choose "Shut Down" in the Operating System',
    explanation: 'Proper shutdown closes apps safely and protects data; yanking the power plug can damage files or the hard drive.'
  },
  tb79: {
    topic: T3,
    prompt: 'Which type of software do you need to visit websites and look up information online?',
    options: ['Web browser (e.g. Chrome, Safari)', 'Paint app', 'Voice recorder', 'Timer app'],
    answer: 'Web browser (e.g. Chrome, Safari)',
    explanation: 'A web browser is an application built for opening and browsing web pages on the Internet.'
  },
  tb80: {
    topic: T3,
    prompt: 'When listening to an English audio passage on a library computer without disturbing others, which output device is best?',
    options: ['Headphones', 'Large loudspeaker', 'Printer', 'Scanner'],
    answer: 'Headphones',
    explanation: 'Headphones are an audio output device that lets you listen clearly without bothering people nearby.'
  },
  tb81: {
    topic: T3,
    prompt: 'Which keyboard key deletes the character just to the left of the cursor when you make a typo?',
    options: ['Backspace', 'Spacebar', 'Caps Lock', 'Shift'],
    answer: 'Backspace',
    explanation: 'The Backspace key removes the character immediately before the cursor, making it ideal for fixing typos.'
  },
  tb82: {
    topic: T3,
    prompt: 'When typing English, which key switches all letters to UPPERCASE until pressed again?',
    options: ['Caps Lock', 'Esc', 'Enter', 'Tab'],
    answer: 'Caps Lock',
    explanation: 'Turning on Caps Lock locks uppercase mode so every English letter typed appears as a capital letter.'
  },
  tb83: {
    topic: T3,
    prompt: 'Which keyboard key starts a new line or paragraph while typing?',
    options: ['Enter (Return)', 'Spacebar', 'Esc', 'Ctrl'],
    answer: 'Enter (Return)',
    explanation: 'Pressing Enter moves the cursor to a new line in a document and is also used to confirm commands.'
  },
  tb84: {
    topic: T3,
    prompt: 'During an online video lesson, which device lets your teacher and classmates see you?',
    options: ['Webcam', 'Printer', 'Speaker', 'USB flash drive'],
    answer: 'Webcam',
    explanation: 'A webcam captures live video and inputs it into the computer — it is a video input device.'
  },
  tb85: {
    topic: T3,
    prompt: 'How is "Cloud Storage" different from a regular USB flash drive?',
    options: [
      'Cloud storage saves files on remote servers via the Internet so you cannot lose a physical drive',
      'Cloud storage is made of cotton',
      'Cloud storage works without Internet on anyone’s computer',
      'Cloud storage can only hold one photo'
    ],
    answer: 'Cloud storage saves files on remote servers via the Internet so you cannot lose a physical drive',
    explanation: 'Cloud drives let you sign in from different devices to access, back up, and share files safely.'
  },
  tb86: {
    topic: T3,
    prompt: 'Which group consists ONLY of "Input Devices"?',
    options: [
      'Keyboard, mouse, microphone',
      'Monitor, printer, headphones',
      'Keyboard, printer, speaker',
      'Mouse, projector, monitor'
    ],
    answer: 'Keyboard, mouse, microphone',
    explanation: 'Keyboards, mice, and microphones all send user input or audio into the computer.'
  },
  tb87: {
    topic: T3,
    prompt: 'Which group consists ONLY of "Output Devices"?',
    options: [
      'Monitor, printer, speaker',
      'Mouse, keyboard, scanner',
      'Microphone, webcam, keyboard',
      'Monitor, mouse, headphones'
    ],
    answer: 'Monitor, printer, speaker',
    explanation: 'Monitors (visuals), printers (paper), and speakers (sound) all present information out to the user.'
  },
  tb88: {
    topic: T3,
    prompt: 'Which type of software is best for creating a slide presentation with text, images, and animations?',
    options: ['Presentation software (e.g. PowerPoint / Google Slides)', 'Voice recorder', 'Calculator', 'Antivirus scanner'],
    answer: 'Presentation software (e.g. PowerPoint / Google Slides)',
    explanation: 'Presentation software arranges text, pictures, and animations across slides for clear talks.'
  },
  tb89: {
    topic: T3,
    prompt: 'Making an extra copy of an important assignment on cloud storage or another drive is called what?',
    options: ['Backup', 'Formatting', 'Zipping', 'Shutting down'],
    answer: 'Backup',
    explanation: 'Backing up important files regularly protects you from losing work if a computer fails or a file is deleted.'
  },
  tb90: {
    topic: T3,
    prompt: 'Why should you avoid blocking a laptop’s air vents on a thick blanket for a long time?',
    options: [
      'It blocks airflow and can cause overheating or hardware damage',
      'It makes the font smaller',
      'It deletes files automatically',
      'It speeds up the Internet'
    ],
    answer: 'It blocks airflow and can cause overheating or hardware damage',
    explanation: 'Computer components generate heat; keeping vents clear ensures safe, stable operation.'
  },

  // ==================== Theme 4: Cyber Safety & Digital Literacy (tb91–tb120) ====================
  tb91: {
    topic: T4,
    prompt: 'Which of the following is private personal information that you must NEVER share with strangers online?',
    options: [
      'Home address, phone number, and school name',
      'Your favourite colour',
      'Your favourite fruit',
      'Your favourite cartoon animal'
    ],
    answer: 'Home address, phone number, and school name',
    explanation: 'Addresses, phone numbers, school names, and HKID numbers can be used to locate you — keep them strictly private.'
  },
  tb92: {
    topic: T4,
    prompt: 'Which of the following passwords is the strongest?',
    options: ['K9#mP2!vQ8', '12345678', 'password', '20180501'],
    answer: 'K9#mP2!vQ8',
    explanation: 'Strong passwords are long and mix uppercase letters, lowercase letters, numbers, and symbols — avoid "12345678" or birthdays.'
  },
  tb93: {
    topic: T4,
    prompt: 'A pop-up appears online saying: "You won a new tablet! Click now and enter your parent’s credit card!" What should you do?',
    options: [
      'Do not click — close the window immediately and tell a parent or teacher',
      'Enter your parent’s card details right away to claim the prize',
      'Forward the link to all your classmates',
      'Download the unknown file it offers'
    ],
    answer: 'Do not click — close the window immediately and tell a parent or teacher',
    explanation: '"Free prize" pop-ups are classic phishing scams designed to steal personal and banking information.'
  },
  tb94: {
    topic: T4,
    prompt: 'A stranger in an online game offers free game coins if you give them your account password. What should you do?',
    options: [
      'Refuse firmly — never share your password with any stranger',
      'Give them the password and change it back later',
      'Send both your password and phone number',
      'Lend them your parent’s account too'
    ],
    answer: 'Refuse firmly — never share your password with any stranger',
    explanation: 'Your password is like your house key — sharing it lets strangers steal your account or scam others.'
  },
  tb95: {
    topic: T4,
    prompt: 'If someone mocks or threatens you in an online chat (cyberbullying), what is the right action to take?',
    options: [
      'Do not argue back — take a screenshot as evidence and tell a parent or teacher immediately',
      'Send even meaner insults back',
      'Stay silent and tell no adult',
      'Send your home address to argue in person'
    ],
    answer: 'Do not argue back — take a screenshot as evidence and tell a parent or teacher immediately',
    explanation: 'Stay calm against cyberbullying: save screenshots, block the sender, and seek help from a trusted adult.'
  },
  tb96: {
    topic: T4,
    prompt: 'What does the "20-20-20" eye-care rule mean when using computers or tablets?',
    options: [
      'Every 20 minutes, look at something 20 feet away for at least 20 seconds',
      'Sleep only 20 minutes a day',
      'Keep eyes 20 millimetres from the screen',
      'Play games for 20 hours a day'
    ],
    answer: 'Every 20 minutes, look at something 20 feet away for at least 20 seconds',
    explanation: 'Looking into the distance regularly relaxes eye muscles and helps prevent eye strain and myopia.'
  },
  tb97: {
    topic: T4,
    prompt: 'When using helpful online information for a school project, which practice best respects copyright?',
    options: [
      'Rewrite the ideas in your own words and clearly cite the source',
      'Copy and paste the whole paragraph as your own work',
      'Delete the author’s name before handing it in',
      'Use paid images without permission or credit'
    ],
    answer: 'Rewrite the ideas in your own words and clearly cite the source',
    explanation: 'Respecting creators by avoiding plagiarism and citing sources is part of responsible digital citizenship.'
  },
  tb98: {
    topic: T4,
    prompt: 'After signing in to a learning platform in the school computer room, what must you remember before leaving?',
    options: [
      'Log out of your account',
      'Write your password on a sticky note on the monitor',
      'Leave the web page open and walk away',
      'Turn the monitor facing backwards'
    ],
    answer: 'Log out of your account',
    explanation: 'Always log out on shared computers so the next user cannot view or alter your account and homework.'
  },
  tb99: {
    topic: T4,
    prompt: 'Before posting a group photo with classmates on a public website, what is the polite and safe thing to do?',
    options: [
      'Ask permission from your classmates and their parents, and avoid showing school badges or addresses',
      'Upload it immediately without asking anyone',
      'Write everyone’s full name and class on the photo',
      'Deliberately post an unflattering photo of a classmate'
    ],
    answer: 'Ask permission from your classmates and their parents, and avoid showing school badges or addresses',
    explanation: 'Always respect others’ privacy and consent, and check backgrounds for private details before posting.'
  },
  tb100: {
    topic: T4,
    prompt: 'What is a "Phishing Email"?',
    options: [
      'A fake email pretending to be a bank, school, or company to trick you into clicking a link and giving your password',
      'An e-book teaching how to catch fish by the sea',
      'An online encyclopaedia about fish',
      'A fishing level in a computer game'
    ],
    answer: 'A fake email pretending to be a bank, school, or company to trick you into clicking a link and giving your password',
    explanation: 'Phishing emails often create false urgency (like "account will be locked") to lure you onto fake websites.'
  },
  tb101: {
    topic: T4,
    prompt: 'Before forwarding a shocking news story you saw online to classmates, what should you do first?',
    options: [
      'Verify whether the source is trustworthy (such as official channels or reliable news)',
      'Forward it to every group chat right away to be first',
      'Assume it must be true because the headline is scary',
      'Add even more dramatic claims before forwarding'
    ],
    answer: 'Verify whether the source is trustworthy (such as official channels or reliable news)',
    explanation: 'Misinformation spreads easily online — always check facts before believing or sharing.'
  },
  tb102: {
    topic: T4,
    prompt: 'Which posture is the healthiest when using a computer?',
    options: [
      'Sit upright with the screen slightly below eye level at a comfortable distance',
      'Lie flat on the desk with your face right next to the screen',
      'Use a tablet under a blanket in a pitch-black room',
      'Play on a tablet while walking down the stairs'
    ],
    answer: 'Sit upright with the screen slightly below eye level at a comfortable distance',
    explanation: 'Good posture and proper lighting protect both your eyesight and your spine.'
  },
  tb103: {
    topic: T4,
    prompt: 'Which action could infect a computer with a virus or malware?',
    options: [
      'Downloading free cracked games from unknown websites',
      'Visiting your school’s official website',
      'Drawing with the built-in Paint app',
      'Running a legitimate antivirus scan'
    ],
    answer: 'Downloading free cracked games from unknown websites',
    explanation: 'Untrusted downloads and cracked software often hide viruses or Trojans that damage data or steal passwords.'
  },
  tb104: {
    topic: T4,
    prompt: 'If a stranger you met online invites you to meet alone at a park, what should you do?',
    options: [
      'Refuse immediately and tell your parents — never meet online strangers alone',
      'Sneak out to see what they look like',
      'Suggest meeting in a quiet alley instead',
      'Tell them your home flat number first'
    ],
    answer: 'Refuse immediately and tell your parents — never meet online strangers alone',
    explanation: 'People can fake their identity online. Primary students must never meet online strangers in person.'
  },
  tb105: {
    topic: T4,
    prompt: 'Which behaviour shows good "Netiquette" on a class discussion board?',
    options: [
      'Being polite, respecting different opinions, and avoiding rude language',
      'Mocking classmates whenever they make a typo',
      'Spamming meaningless messages nonstop',
      'Posting embarrassing secrets about others'
    ],
    answer: 'Being polite, respecting different opinions, and avoiding rude language',
    explanation: 'Good manners and empathy matter just as much online as they do face to face.'
  },
  tb106: {
    topic: T4,
    prompt: 'What is a "Digital Footprint"?',
    options: [
      'The trail of records left behind by our browsing, comments, and posts online',
      'Shoe prints on a keyboard',
      'Fingerprints on a computer monitor',
      'The sound of a mouse moving on a desk'
    ],
    answer: 'The trail of records left behind by our browsing, comments, and posts online',
    explanation: 'Even deleted online posts may be screenshotted or archived, so always think before you post.'
  },
  tb107: {
    topic: T4,
    prompt: 'Why is it unsafe to use the exact same password for every website?',
    options: [
      'If one website leaks your password, all your other accounts are put at risk too',
      'Computers refuse to accept repeated passwords',
      'Using one password slows down the Internet',
      'It breaks the keyboard keys'
    ],
    answer: 'If one website leaks your password, all your other accounts are put at risk too',
    explanation: 'Using unique passwords for important accounts stops one data leak from compromising everything.'
  },
  tb108: {
    topic: T4,
    prompt: 'What does "https://" with a padlock icon in the browser address bar usually indicate?',
    options: [
      'Data sent between your browser and the website is encrypted',
      'Everything on the website is free',
      'The website can never contain fake news',
      'Your computer is locked and unusable'
    ],
    answer: 'Data sent between your browser and the website is encrypted',
    explanation: 'HTTPS encrypts your connection to protect data in transit — though you should still check whether a site is trustworthy.'
  },
  tb109: {
    topic: T4,
    prompt: 'When connected to free, unencrypted public Wi-Fi in a mall or café, what should you avoid doing?',
    options: [
      'Logging in to online banking or entering important passwords',
      'Checking the mall floor map',
      'Checking the weather forecast',
      'Checking bus arrival times'
    ],
    answer: 'Logging in to online banking or entering important passwords',
    explanation: 'Unsecured public Wi-Fi can be eavesdropped on by hackers, so avoid sending sensitive passwords over it.'
  },
  tb110: {
    topic: T4,
    prompt: 'What is the most likely negative effect of playing on a phone or tablet right before bedtime?',
    options: [
      'Screen blue light and excitement disturb sleep quality, leaving you tired the next day',
      'Your homework writes itself overnight',
      'Your night vision becomes sharper than an owl’s',
      'Your pillow turns hard'
    ],
    answer: 'Screen blue light and excitement disturb sleep quality, leaving you tired the next day',
    explanation: 'Putting screens away an hour before bed helps your brain wind down for deep, restful sleep.'
  },
  tb111: {
    topic: T4,
    prompt: 'If you feel hooked on video games and start skipping homework and outdoor play, what is the best solution?',
    options: [
      'Work with your parents to set a daily screen-time schedule that balances study and exercise',
      'Turn off the alarm and keep playing',
      'Sneak up in the middle of the night to play',
      'Give up all outdoor activities'
    ],
    answer: 'Work with your parents to set a daily screen-time schedule that balances study and exercise',
    explanation: 'Healthy screen-time habits keep study, rest, exercise, and entertainment in balance.'
  },
  tb112: {
    topic: T4,
    prompt: 'Which online nickname is both safe and suitable for a Primary 3 student?',
    options: ['HappyRobot2027', 'RealName_Room1204_ShaTin', '91234567_Phone', 'HKID_A123456'],
    answer: 'HappyRobot2027',
    explanation: 'A safe nickname should be fun and never reveal your real full name, address, phone number, or HKID.'
  },
  tb113: {
    topic: T4,
    prompt: 'How do antivirus software and regular system updates help your computer?',
    options: [
      'They patch security holes and block viruses and malware',
      'They let the computer run without electricity',
      'They turn an old computer into a flying machine',
      'They print free colour posters'
    ],
    answer: 'They patch security holes and block viruses and malware',
    explanation: 'Keeping your OS and antivirus up to date is a key line of defence against cyber threats.'
  },
  tb114: {
    topic: T4,
    prompt: 'A classmate shares their learning-platform password and asks you to submit homework for them. What should you do?',
    options: [
      'Remind them to keep passwords private and suggest they do it themselves or ask the teacher',
      'Write down their password and share it with other friends',
      'Change their password as a prank',
      'Secretly read their private messages'
    ],
    answer: 'Remind them to keep passwords private and suggest they do it themselves or ask the teacher',
    explanation: 'Protecting both your own and your friends’ account security matters — passwords should stay with the owner and parents.'
  },
  tb115: {
    topic: T4,
    prompt: 'What is the advantage of choosing "Creative Commons (CC)" images for a school presentation?',
    options: [
      'You can use them legally while respecting the creator’s licence and copyright',
      'Their file size is always zero',
      'You can find them without the Internet',
      'You can claim you drew them yourself in a competition'
    ],
    answer: 'You can use them legally while respecting the creator’s licence and copyright',
    explanation: 'Using openly licensed materials and crediting the author respects intellectual property.'
  },
  tb116: {
    topic: T4,
    prompt: 'Where is the safest place to download a new app on a phone or tablet?',
    options: [
      'From official app stores (App Store / Google Play) with a parent’s approval',
      'From an unknown link in a stranger’s text message',
      'From a random pop-up advertisement',
      'From an unknown installer file sent by someone'
    ],
    answer: 'From official app stores (App Store / Google Play) with a parent’s approval',
    explanation: 'Official stores review apps for security, and parental approval greatly reduces the risk of malware.'
  },
  tb117: {
    topic: T4,
    prompt: 'Which of the following is an example of "Cyberbullying"?',
    options: [
      'Posting edited photos in a group chat to mock a classmate and telling everyone to exclude them',
      'Wishing classmates good luck for exams in a group chat',
      'Reminding classmates to bring art supplies tomorrow',
      'Sharing the assembly time for a school picnic'
    ],
    answer: 'Posting edited photos in a group chat to mock a classmate and telling everyone to exclude them',
    explanation: 'Using the Internet to insult, threaten, humiliate, or deliberately exclude someone is cyberbullying.'
  },
  tb118: {
    topic: T4,
    prompt: 'If you accidentally click on an upsetting or age-inappropriate video online, what should you do?',
    options: [
      'Close the web page immediately and tell a parent or teacher',
      'Keep staring at it and share it with classmates',
      'Hide the computer and stay silent',
      'Keep clicking the ads next to it'
    ],
    answer: 'Close the web page immediately and tell a parent or teacher',
    explanation: 'Do not panic — close the page right away and let a trusted adult help set up parental filters.'
  },
  tb119: {
    topic: T4,
    prompt: 'Why can writing messages in ALL CAPS with lots of exclamation marks or harsh words cause trouble?',
    options: [
      'The reader cannot see your face or hear your tone, so they may think you are shouting or angry',
      'The reader will hear music',
      'The text disappears automatically',
      'It increases phone battery life'
    ],
    answer: 'The reader cannot see your face or hear your tone, so they may think you are shouting or angry',
    explanation: 'Text messages lack facial expressions and tone of voice, so choosing polite wording is extra important.'
  },
  tb120: {
    topic: T4,
    prompt: 'You receive an email claiming to be from a "school teacher", using a strange link to ask for your parent’s bank password. How should you judge it?',
    options: [
      'It is a suspicious phishing scam — tell your parents and verify through official school channels',
      'Follow it right away because it says "teacher"',
      'Send the password first and ask the teacher later',
      'Print the email and stick it in the corridor'
    ],
    answer: 'It is a suspicious phishing scam — tell your parents and verify through official school channels',
    explanation: 'A real school will never ask for parents’ bank passwords via suspicious links — always verify officially.'
  },

  // ==================== Theme 5: Smart Living & STEM (tb121–tb150) ====================
  tb121: {
    topic: T5,
    prompt: 'Which wireless technology powers Hong Kong’s Octopus card when you tap it on the MTR or bus?',
    options: [
      'Contactless smart card / RFID (NFC) sensing technology',
      'Steam engine power',
      'Ordinary bar magnets',
      'Microscope optics'
    ],
    answer: 'Contactless smart card / RFID (NFC) sensing technology',
    explanation: 'Octopus uses RFID/NFC wireless sensing so a quick tap on the reader completes payment in a fraction of a second.'
  },
  tb122: {
    topic: T5,
    prompt: 'What is the black-and-white square pattern we scan with a phone camera to order food or open a learning link?',
    options: ['QR Code', 'Chessboard', 'Fingerprint lock', 'Pixel art frame'],
    answer: 'QR Code',
    explanation: 'A QR (Quick Response) Code stores web addresses or text so cameras can read it instantly.'
  },
  tb123: {
    topic: T5,
    prompt: 'Why do automatic doors at a shopping mall open by themselves when you walk up to them?',
    options: ['A sensor above the door detects your movement', 'A printer opens the door', 'A USB flash drive pulls it', 'A keyboard pushes it'],
    answer: 'A sensor above the door detects your movement',
    explanation: 'An infrared or motion sensor detects someone approaching and sends a signal to open the door.'
  },
  tb124: {
    topic: T5,
    prompt: 'A smartphone voice assistant understands "Will it rain in Hong Kong today?" and replies. What technology powers this?',
    options: ['Artificial Intelligence (AI) and speech recognition', '3D printing', 'Hydroelectric power', 'Letterpress printing'],
    answer: 'Artificial Intelligence (AI) and speech recognition',
    explanation: 'Speech recognition turns your voice into text, and AI understands the question to fetch the weather forecast.'
  },
  tb125: {
    topic: T5,
    prompt: 'What is the biggest difference between a "3D Printer" and an ordinary paper printer?',
    options: [
      'A 3D printer builds material layer by layer to create solid 3D objects',
      'A 3D printer only prints black-and-white essays',
      'A 3D printer needs no material at all',
      'A 3D printer is only for playing music'
    ],
    answer: 'A 3D printer builds material layer by layer to create solid 3D objects',
    explanation: '3D printers turn digital 3D models into real objects layer by layer — used for prototypes, parts, and medical aids.'
  },
  tb126: {
    topic: T5,
    prompt: 'What do the four letters S, T, E, M stand for in STEM education?',
    options: [
      'Science, Technology, Engineering, Mathematics',
      'Sports, Travel, English, Music',
      'Sun, Trees, Earth, Moon',
      'Safety, Time, Electricity, Money'
    ],
    answer: 'Science, Technology, Engineering, Mathematics',
    explanation: 'STEM integrates Science, Technology, Engineering, and Mathematics to solve real-world problems.'
  },
  tb127: {
    topic: T5,
    prompt: 'Which of the following is an example of "Eco-Tech" using renewable energy?',
    options: [
      'Installing solar panels on a school rooftop',
      'Leaving air-conditioners and lights on in empty classrooms',
      'Throwing plastic bottles into general rubbish bins',
      'Burning large amounts of coal for electricity'
    ],
    answer: 'Installing solar panels on a school rooftop',
    explanation: 'Solar energy is clean and renewable, helping cut carbon emissions and protect the planet.'
  },
  tb128: {
    topic: T5,
    prompt: 'What parts help a robot vacuum cleaner avoid table legs and walls at home?',
    options: ['Distance / collision sensors', 'Books and rulers', 'Loudspeakers', 'Printer ink cartridges'],
    answer: 'Distance / collision sensors',
    explanation: 'Sensors let the robot detect obstacles around it so its program can turn or steer around them.'
  },
  tb129: {
    topic: T5,
    prompt: 'A smart street lamp turns on automatically at dusk and switches off at dawn. Which sensor does it mainly use?',
    options: ['Light sensor', 'Temperature sensor', 'Smell sensor', 'Weight sensor'],
    answer: 'Light sensor',
    explanation: 'A light sensor detects surrounding brightness so street lamps turn on only when needed, saving energy.'
  },
  tb130: {
    topic: T5,
    prompt: 'Many Hong Kong bus stops display live arrival times like "Next bus in 3 mins". Which positioning technology makes this possible?',
    options: ['Global Positioning System (GPS) and wireless networks', 'A compass and a telescope', 'A paper road map', 'A sand hourglass'],
    answer: 'Global Positioning System (GPS) and wireless networks',
    explanation: 'GPS tracks each bus’s live location and sends it over wireless networks to calculate real-time arrival estimates.'
  },
  tb131: {
    topic: T5,
    prompt: 'When you point a tablet camera at a book and a 3D dinosaur pops up on screen over the real page, what technology is this?',
    options: ['Augmented Reality (AR)', 'Fax machine', 'Telegraph', 'Black-and-white photocopying'],
    answer: 'Augmented Reality (AR)',
    explanation: 'Augmented Reality (AR) overlays digital 3D visuals onto the real world to make learning interactive.'
  },
  tb132: {
    topic: T5,
    prompt: 'Putting on a special headset that immerses you completely inside a 3D space station or underwater world is called what?',
    options: ['Virtual Reality (VR)', 'Barcode scanning', 'Voice recording', 'Word processing'],
    answer: 'Virtual Reality (VR)',
    explanation: 'Virtual Reality (VR) creates a fully immersive 3D virtual environment.'
  },
  tb133: {
    topic: T5,
    prompt: 'A smart flower pot in a school garden waters plants automatically when the soil gets too dry. Which sensor does it need?',
    options: ['Soil moisture sensor', 'Sound sensor', 'Fingerprint sensor', 'Speed sensor'],
    answer: 'Soil moisture sensor',
    explanation: 'A soil moisture sensor measures water levels in the soil and triggers the water pump when it drops below a set threshold.'
  },
  tb134: {
    topic: T5,
    prompt: 'Which of the following is a positive, responsible use of a "Drone" in real life?',
    options: [
      'Helping search-and-rescue teams find lost hikers and inspecting farmland',
      'Flying recklessly next to an airport runway',
      'Spying through people’s apartment windows',
      'Dropping rubbish from the sky'
    ],
    answer: 'Helping search-and-rescue teams find lost hikers and inspecting farmland',
    explanation: 'Drones assist in rescue missions, mapping, and farming — and must always be flown safely according to regulations.'
  },
  tb135: {
    topic: T5,
    prompt: 'An air-conditioner’s thermostat automatically adjusts cooling when the room reaches 25°C. Which sensor does it rely on?',
    options: ['Temperature sensor', 'Light sensor', 'Sound sensor', 'Magnetic sensor'],
    answer: 'Temperature sensor',
    explanation: 'A temperature sensor constantly measures room temperature to keep it comfortable while saving electricity.'
  },
  tb136: {
    topic: T5,
    prompt: 'What is the best attitude when using AI tools (like smart translation or image generators) to help with learning?',
    options: [
      'Use AI as a study helper and always fact-check its answers yourself',
      'Blindly trust every single word AI says without checking',
      'Ask AI to write all your homework and copy it directly',
      'Tell AI your home address and passwords'
    ],
    answer: 'Use AI as a study helper and always fact-check its answers yourself',
    explanation: 'AI can make mistakes — use it to spark ideas while keeping independent judgement and academic honesty.'
  },
  tb137: {
    topic: T5,
    prompt: 'Hong Kong’s street-side "Smart Recycling Machines" scan plastic bottle barcodes and award points. What do they promote?',
    options: ['Waste reduction and clean recycling', 'Creating more plastic waste', 'Wasting electricity', 'Encouraging littering'],
    answer: 'Waste reduction and clean recycling',
    explanation: 'Smart recycling machines pair sensors with rewards to motivate citizens to recycle cleanly.'
  },
  tb138: {
    topic: T5,
    prompt: 'What does "Internet of Things (IoT)" refer to?',
    options: [
      'Connecting everyday appliances and devices to the Internet to share data and enable remote control',
      'A website that only sells books',
      'Cargo ships carrying goods',
      'A traditional card game'
    ],
    answer: 'Connecting everyday appliances and devices to the Internet to share data and enable remote control',
    explanation: 'Smartwatches, smart lights, and smart air-conditioners connected over the Internet are all IoT examples.'
  },
  tb139: {
    topic: T5,
    prompt: 'At a supermarket checkout, the cashier scans black-and-white vertical lines on a product to show its price. What are those lines called?',
    options: ['Barcode', 'Musical staff', 'Zebra crossing', 'Ruler markings'],
    answer: 'Barcode',
    explanation: 'A barcode encodes a product ID so the checkout system looks up its name and price rapidly without manual errors.'
  },
  tb140: {
    topic: T5,
    prompt: 'In the Engineering Design Process, what should you do right after building a STEM prototype?',
    options: [
      'Test it, identify weaknesses, and improve the design',
      'Throw it away without looking',
      'Never modify it again',
      'Claim it is perfect without testing'
    ],
    answer: 'Test it, identify weaknesses, and improve the design',
    explanation: 'Engineering follows "Design → Build → Test → Improve", iterating step by step to make solutions stronger.'
  },
  tb141: {
    topic: T5,
    prompt: 'Compared with traditional petrol cars, how do electric vehicles (EVs) benefit Hong Kong’s roadside air quality?',
    options: [
      'They produce zero tailpipe exhaust while driving, reducing air pollution',
      'They emit thicker black smoke',
      'Their engines are much louder',
      'They burn huge amounts of petrol'
    ],
    answer: 'They produce zero tailpipe exhaust while driving, reducing air pollution',
    explanation: 'Electric vehicles run on battery-powered motors with zero roadside exhaust, helping keep city air cleaner.'
  },
  tb142: {
    topic: T5,
    prompt: 'A smartwatch counts your daily steps and monitors your heart rate. What category of tech product is it?',
    options: ['Wearable technology', 'Large printing machine', 'Kitchen cooking appliance', 'Stationery'],
    answer: 'Wearable technology',
    explanation: 'Wearable devices pack sensors into compact gadgets worn on the body to track fitness and health.'
  },
  tb143: {
    topic: T5,
    prompt: 'Smart escalators slow down when nobody is riding and speed back up when someone steps near. What is the advantage?',
    options: [
      'Saves electricity and reduces mechanical wear',
      'Stops passengers from using the escalator',
      'Purely for fun',
      'Uses up more electricity'
    ],
    answer: 'Saves electricity and reduces mechanical wear',
    explanation: 'Adjusting speed on demand using sensors is a smart, energy-saving urban design.'
  },
  tb144: {
    topic: T5,
    prompt: 'A library self-checkout kiosk lets you place several books on a pad to borrow them at once. What technology identifies the books?',
    options: ['RFID electronic tags or barcode scanning', 'Weighing the books', 'Smelling the paper', 'Counting the pages'],
    answer: 'RFID electronic tags or barcode scanning',
    explanation: 'RFID chips or barcodes inside library books make self-borrowing and returning fast and accurate.'
  },
  tb145: {
    topic: T5,
    prompt: 'In public washrooms, sensor taps turn water on when your hands are underneath and stop when you pull away. What are the two benefits?',
    options: [
      'More hygienic (fewer germs touched) and saves water',
      'Water can never turn off',
      'You must hit the tap hard to get water',
      'It wastes more fresh water'
    ],
    answer: 'More hygienic (fewer germs touched) and saves water',
    explanation: 'Infrared sensor taps avoid touching handles and prevent water waste from taps left running.'
  },
  tb146: {
    topic: T5,
    prompt: '"Hydroponics" with LED grow lights lets us grow vegetables indoors. What is its key feature?',
    options: [
      'Growing plants without soil using nutrient-rich water, saving space and water',
      'Growing vegetables with zero water',
      'It only works in deserts',
      'It only grows plastic vegetables'
    ],
    answer: 'Growing plants without soil using nutrient-rich water, saving space and water',
    explanation: 'Hydroponics combines controlled lighting and recirculating water — ideal for urban farming in dense cities like Hong Kong.'
  },
  tb147: {
    topic: T5,
    prompt: 'The Hong Kong Observatory provides district forecasts and live rainfall radar maps. How is this weather data mainly collected?',
    options: [
      'Weather satellites, radar, and automatic weather station sensors',
      'Playing rock-paper-scissors',
      'Reading an old calendar',
      'Rolling dice'
    ],
    answer: 'Weather satellites, radar, and automatic weather station sensors',
    explanation: 'Modern meteorology combines satellites, radar, sensors, and supercomputers for accurate forecasts.'
  },
  tb148: {
    topic: T5,
    prompt: 'In hospitals, delivery robots can take lifts automatically to deliver medicine to nurses’ stations. How does this help medical staff?',
    options: [
      'Takes over routine delivery tasks so doctors and nurses can focus on caring for patients',
      'Replaces all doctors in surgery completely',
      'Blocks hospital corridors',
      'Adds extra physical workload for nurses'
    ],
    answer: 'Takes over routine delivery tasks so doctors and nurses can focus on caring for patients',
    explanation: 'Service robots assist humans by handling repetitive transport jobs, improving efficiency and hygiene.'
  },
  tb149: {
    topic: T5,
    prompt: 'When building a strong paper bridge in a school STEM challenge, why does folding flat paper into triangles or corrugations make it stronger?',
    options: [
      'Triangular and folded structures distribute load evenly and greatly boost strength',
      'It makes the paper much heavier',
      'Purely to look like a cake',
      'It reduces the colour of the paper'
    ],
    answer: 'Triangular and folded structures distribute load evenly and greatly boost strength',
    explanation: 'Triangles are structurally rigid and stable — a key principle in bridge and architectural engineering.'
  },
  tb150: {
    topic: T5,
    prompt: 'Hong Kong’s "Smart Mobility" apps show real-time traffic jams and available parking spaces. How does this benefit citizens?',
    options: [
      'Helps plan better routes, saves time, and reduces traffic-jam emissions',
      'Stops everyone from going out',
      'Makes roads narrower',
      'Increases travelling time'
    ],
    answer: 'Helps plan better routes, saves time, and reduces traffic-jam emissions',
    explanation: 'Smart Mobility uses open data and live updates to make city transport smoother and greener.'
  }
};

export const DAILY_BANK_EN = DAILY_BANK.map((q) => {
  const ov = DAILY_BANK_EN_MAP[q.id];
  return ov ? { ...q, ...ov } : q;
});

export function getDailyBank(lang = getLang()) {
  return lang === 'en' ? DAILY_BANK_EN : DAILY_BANK;
}
