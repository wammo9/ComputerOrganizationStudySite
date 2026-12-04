export const early = [
  {
    id: "isa",
    title: "ISA & SystemVerilog",
    lectures: [1, 2, 3, 4],
    priority: "foundation",
    summary: "Trace software down to machine code, then model what the hardware does.",
    notes: [
      {
        title: "From source code to the processor",
        body: "A compiler translates high-level source into lower-level instructions. An assembler encodes assembly mnemonics and operands as machine instructions. An ISA defines the instructions, register state, memory behavior, and other rules visible to software. A microarchitecture implements those rules with a datapath and control logic."
      },
      {
        title: "RISC, CISC, and stored programs",
        body: "RV32I uses regular instruction formats and a load-store design. Loads and stores move data between memory and registers, while arithmetic operates on register values and immediates. CISC ISAs can expose more complex operations or addressing modes. In the stored-program model, instructions are encoded in memory and the program counter supplies the fetch address."
      },
      {
        title: "Instruction fields",
        body: "Registers and immediate values are operands. The opcode identifies an instruction family, and additional function fields distinguish operations within that family. A destination field selects where a result is written when the instruction has a register result. The same bit pattern has meaning only under the ISA and format that define it."
      },
      {
        title: "Combinational SystemVerilog",
        body: "Modules communicate through ports and can operate concurrently. Use assign or always_comb for combinational logic. In an always_comb block, assign each output on every path so the design does not need storage to preserve an old value. Packed vectors use declarations such as logic [7:0] x, and x[7:4] selects the high nibble."
      },
      {
        title: "Sequential SystemVerilog and testbenches",
        body: "Use always_ff with an edge event to describe clocked state. Nonblocking assignments (<=) evaluate their right-hand sides before the scheduled state updates take effect, so two registers can sample one another's old values on the same edge. Testbenches drive inputs, generate clocks, and check results without becoming part of the synthesized circuit."
      }
    ],
    quiz: [
      {
        prompt: "Which change can preserve an ISA while changing the microarchitecture?",
        options: ["Change the meaning of the ADD opcode", "Make a load write to a different architectural destination", "Add a pipeline while preserving instruction results", "Remove an instruction the ISA promises"],
        answer: 2,
        explanation: "Pipelining changes how instructions execute inside the processor. The ISA rules and software-visible results can stay the same."
      },
      {
        prompt: "Which tool translates an assembly mnemonic and operands into machine-code bits?",
        options: ["Assembler", "Clock generator", "Testbench", "Register file"],
        answer: 0,
        explanation: "The assembler applies the instruction encoding defined by the target ISA."
      },
      {
        prompt: "Which operation fits the RV32I load-store model?",
        options: ["An ADD directly modifies a value at a memory address", "An ADD uses a memory address as a second source operand", "A store loads a word into a register", "A load reads a memory word before register arithmetic uses it"],
        answer: 3,
        explanation: "The load moves the word into a register. A separate arithmetic instruction operates on the register value."
      },
      {
        prompt: "If bus = 8'b1010_0011, what does bus[7:4] select?",
        options: ["0011", "1010", "0101", "1100"],
        answer: 1,
        explanation: "Bits 7 through 4 are the leftmost four bits in this declaration."
      },
      {
        prompt: "An always_comb block assigns y only when en is 1. What problem can this introduce?",
        options: ["The opcode becomes invalid", "The clock always runs twice as fast", "The circuit may infer a latch to hold the old value of y", "The type of y changes to a wire automatically"],
        answer: 2,
        explanation: "When en is 0, the block never gives y a new value. Keeping the old value requires storage."
      },
      {
        prompt: "In an always_ff block, a <= b and b <= a execute together. Before the edge, a is 3 and b is 9. What happens after the updates?",
        options: ["a is 9 and b is 3", "Both are 9", "Both are 3", "a remains 3 and b remains 9"],
        answer: 0,
        explanation: "Each nonblocking assignment samples the pre-update value of the other register, so the values swap."
      }
    ],
    practice: [
      {
        prompt: "A register update reads q <= {q[2:0], din}. Starting from q = 4'b1011, trace two rising edges with din = 0 and then din = 1.",
        answer: "q becomes 0110, then 1101.",
        steps: [
          "At the first edge, q[2:0] is 011. Append the sampled 0 to produce 0110.",
          "At the second edge, the old q is now 0110. Its low three bits are 110. Append the sampled 1 to produce 1101."
        ]
      },
      {
        prompt: "Processor A and processor B both implement RV32I. A executes instructions one at a time and B overlaps them. Which facts must match for an ADD instruction, and which can differ?",
        answer: "The machine encoding and architectural result must match. Cycle count and internal execution can differ.",
        steps: [
          "Decode the same machine instruction according to the ISA on both CPUs.",
          "Both CPUs must read the same architectural inputs and produce the same architectural destination value under the same starting state.",
          "Pipeline stages, internal forwarding, and how many cycles the work takes are implementation choices."
        ]
      }
    ]
  },
  {
    id: "riscv",
    title: "RISC-V Instructions",
    lectures: [5, 6, 7, 8, 9, 10],
    priority: "foundation",
    summary: "Decode instructions and trace registers, memory bytes, branches, and calls.",
    notes: [
      {
        title: "Numbers, masks, and shifts",
        body: "For n bits, unsigned values run from 0 to 2ⁿ − 1 and two's-complement values from −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1. Sign extension repeats the sign bit, and zero extension adds zeros. AND clears unselected bits, OR sets selected bits, and XOR toggles selected bits. A logical right shift inserts zeros, while an arithmetic right shift repeats the sign bit. SLT and SLTU interpret the same bits as signed and unsigned respectively."
      },
      {
        title: "Instruction formats and registers",
        body: "x0 reads as zero and discards writes. R-type instructions use rs1, rs2, and rd. I-type instructions include immediate ALU operations, loads, and JALR. S-type stores split the offset across two fields and use rs1 as the address base and rs2 as write data. Branch, upper-immediate, and direct jump formats are also labeled B/SB, U, and J/UJ in the slides."
      },
      {
        title: "Effective addresses and byte order",
        body: "Loads and stores add a sign-extended offset to the base register. In little-endian memory, the least significant byte is at the lowest address. LB and LH sign-extend their results, while LBU and LHU zero-extend. SB and SH store the low 8 and 16 bits of rs2. A naturally aligned address is a multiple of the access width."
      },
      {
        title: "Branches, jumps, and procedures",
        body: "A taken conditional branch adds its signed, reconstructed offset to the branch's PC. A branch or JAL offset has a low zero bit. JAL saves PC + 4 and uses a PC-relative target. JALR saves PC + 4, adds a signed immediate to rs1, and clears target bit 0. By convention x1 is the return-address register and x2 is the stack pointer. A return commonly uses jalr x0, 0(x1)."
      },
      {
        title: "Upper immediates",
        body: "LUI places the 20-bit immediate in bits 31:12 and clears the low 12 bits. AUIPC adds that shifted value to the current instruction's PC. When combining LUI and ADDI to build a constant, ADDI's 12-bit immediate is signed, so adjust the upper part if the low part has bit 11 set."
      }
    ],
    quiz: [
      {
        prompt: "What value does 8-bit 1111_1011 represent in two's complement?",
        options: ["251", "−5", "−123", "5"],
        answer: 1,
        explanation: "Interpret the pattern as unsigned 251 and subtract 256 because the sign bit is set. The result is −5."
      },
      {
        prompt: "A byte at address 0x40 is 0xD2. What does RV32I lbu x5, 0(x3) write when x3 = 0x40?",
        options: ["0xFFFFFFD2", "0xD2000000", "0x0000002D", "0x000000D2"],
        answer: 3,
        explanation: "LBU zero-extends the byte. LB would sign-extend the same byte to 0xFFFFFFD2."
      },
      {
        prompt: "What does sw x7, −4(x6) do?",
        options: ["Stores the low 32 bits of x7 at address x6 − 4", "Stores the low 32 bits of x6 at address x7 − 4", "Loads x7 from x6 − 4", "Writes x6 − 4 into x7"],
        answer: 0,
        explanation: "A store uses rs1 (x6) as the base and rs2 (x7) as the data to write."
      },
      {
        prompt: "A JAL is at address 0x120 and has a decoded byte offset of 0x20. Which link and target does it compute?",
        options: ["Link 0x120, target 0x144", "Link 0x140, target 0x124", "Link 0x124, target 0x140", "Link 0x124, target 0x020"],
        answer: 2,
        explanation: "The link is PC + 4, while the target is PC plus the offset."
      },
      {
        prompt: "On RV32I, what is 0x80000000 shifted right one place with SRA?",
        options: ["0x40000000", "0xC0000000", "0x00000000", "0x80000000"],
        answer: 1,
        explanation: "SRA shifts the original top bit one place right and inserts another copy of it into the top position."
      },
      {
        prompt: "Which instruction adds an upper immediate to the current instruction address?",
        options: ["JALR", "LUI", "SLLI", "AUIPC"],
        answer: 3,
        explanation: "AUIPC shifts the immediate left by 12 and adds it to the current PC. LUI writes the shifted immediate by itself."
      },
      {
        prompt: "Which comparison branches for x5 = 0xFFFFFFFF and x6 = 1?",
        options: ["blt x5, x6", "bltu x5, x6", "bge x5, x6", "beq x5, x6"],
        answer: 0,
        explanation: "BLT treats x5 as −1, which is less than 1. BLTU sees x5 as the largest unsigned 32-bit integer."
      }
    ],
    practice: [
      {
        prompt: "On little-endian RV32I, x4 = 0xA1B2C3D4 and x8 = 0x100. Trace sw x4, 0(x8), then lh x5, 2(x8), then lbu x6, 1(x8).",
        answer: "Memory at 0x100–0x103 holds D4 C3 B2 A1. x5 = 0xFFFFA1B2 and x6 = 0x000000C3.",
        steps: [
          "Place the least significant byte D4 at the lowest address, then C3, B2, and A1 at increasing addresses.",
          "The halfword starting at 0x102 has low byte B2 and high byte A1. Its top bit is 1, so LH extends with ones.",
          "The byte at 0x101 is C3. LBU extends it with zeros."
        ]
      },
      {
        prompt: "Build 0x12345F80 in x9 with LUI and ADDI on RV32I.",
        answer: "lui x9, 0x12346 followed by addi x9, x9, −128.",
        steps: [
          "The low 12 bits, 0xF80, encode −128 as a signed immediate.",
          "Use the next upper value, 0x12346, so LUI produces 0x12346000.",
          "Adding −128 produces the requested 0x12345F80."
        ]
      },
      {
        prompt: "At PC = 0x2040, a BNE compares x3 = 7 and x9 = 9 and has a decoded byte offset of −12. Find the next PC. Then compute the target and link of jalr x5, −4(x7) at PC = 0x2200 with x7 = 0x3005.",
        answer: "BNE next PC = 0x2034. JALR target = 0x3000 and x5 = 0x2204.",
        steps: [
          "The operands differ, so BNE uses its target. Subtract 0xC from 0x2040.",
          "JALR adds −4 to 0x3005 to get 0x3001 and clears its least significant bit.",
          "JALR writes the address following itself, 0x2204, into x5."
        ]
      }
    ]
  },
  {
    id: "logic",
    title: "Digital Logic",
    lectures: [11, 12, 13],
    priority: "foundation",
    summary: "Build logic from truth tables and follow how state changes with the clock.",
    notes: [
      {
        title: "Combinational building blocks",
        body: "A combinational circuit's outputs depend on its current inputs. Build a truth table, write a product term for each output-1 row, then OR those terms. Use Boolean identities, including De Morgan's rules, to simplify. A multiplexer chooses among data inputs, and a decoder asserts the line selected by an encoded value."
      },
      {
        title: "Adders and the ALU",
        body: "A full adder computes sum = A XOR B XOR Cin and carry = (A AND B) OR (Cin AND (A XOR B)). Ripple-carry addition feeds each carry into the next bit. Two's-complement subtraction uses A + (~B) + 1. Signed overflow in addition occurs when equal-sign inputs produce an opposite-sign result. Carry out measures a different condition for unsigned arithmetic. The Zero flag is set when all result bits are zero."
      },
      {
        title: "Latches, flip-flops, and the register file",
        body: "A latch can update throughout its active level. An edge-triggered D flip-flop samples D at its active edge and holds its output between edges. An SR latch has set and reset controls, with a forbidden input combination that depends on the gate implementation. Registers group flip-flops, and a register file selects which registers to read or write through address inputs and a write enable."
      },
      {
        title: "Finite-state machines",
        body: "The state register holds the current state. Combinational logic computes next state from that state and the inputs. A Moore output depends on current state, and a Mealy output depends on current state and input. To implement an FSM, encode the states, convert the transition diagram into a truth table, and derive the next-state and output equations."
      }
    ],
    quiz: [
      {
        prompt: "Which expression is equivalent to NOT (A OR B)?",
        options: ["(NOT A) OR (NOT B)", "(NOT A) AND B", "A AND B", "(NOT A) AND (NOT B)"],
        answer: 3,
        explanation: "De Morgan's rule distributes negation and changes OR to AND."
      },
      {
        prompt: "A full adder receives A = 1, B = 0, and Cin = 1. What are Sum and Cout?",
        options: ["Sum 1, Cout 0", "Sum 0, Cout 1", "Sum 1, Cout 1", "Sum 0, Cout 0"],
        answer: 1,
        explanation: "The input bits add to binary 10, so the low bit is 0 and the carry is 1."
      },
      {
        prompt: "When does a positive-edge-triggered D flip-flop ordinarily sample D?",
        options: ["On the clock's rising edge", "During the entire high clock level", "On the clock's falling edge", "Whenever D changes"],
        answer: 0,
        explanation: "The edge-triggered flip-flop samples at the rising transition and holds the captured value between edges."
      },
      {
        prompt: "In a Moore FSM, what determines the output?",
        options: ["Only the next input", "The clock frequency", "The current state", "The current input and the previous output"],
        answer: 2,
        explanation: "A Moore machine's output is a function of the current state."
      },
      {
        prompt: "Which 4-bit addition has signed overflow?",
        options: ["1111 + 0001 = 0000", "0100 + 0101 = 1001", "1000 + 0001 = 1001", "1100 + 0010 = 1110"],
        answer: 1,
        explanation: "The mathematical sum is 4 + 5 = 9, beyond the signed 4-bit maximum of 7."
      },
      {
        prompt: "What building block selects one of two register values for a shared output?",
        options: ["Clock divider", "OR gate with no selector", "Set/reset latch", "Multiplexer"],
        answer: 3,
        explanation: "A multiplexer routes the selected data input to the output."
      }
    ],
    practice: [
      {
        prompt: "A logic function is 1 exactly when A and B differ. Write the sum of products and name the equivalent gate.",
        answer: "(NOT A AND B) OR (A AND NOT B), implemented by XOR.",
        steps: [
          "The output-1 rows are A = 0, B = 1 and A = 1, B = 0.",
          "Write one AND term for each row, with the variables at 0 negated.",
          "OR the two terms. This is the XOR truth table."
        ]
      },
      {
        prompt: "Design a Moore FSM whose output is 1 whenever the input stream has contained an odd number of ones. Give the two states, transitions, outputs, and initial state.",
        answer: "Start in Even with output 0. Odd has output 1. A 0 holds the state and a 1 toggles it.",
        steps: [
          "An empty stream contains zero ones, so the initial state is Even.",
          "A new 1 flips parity. A new 0 keeps parity.",
          "Encode Even as q = 0 and Odd as q = 1. Then next q is q XOR input and the Moore output is q."
        ]
      },
      {
        prompt: "Add 0110 and 0101 using four bits. Give the result bits, carry out, and signed overflow status.",
        answer: "1011, carry out 0, signed overflow yes.",
        steps: [
          "The unsigned sum is 6 + 5 = 11, which fits in four bits as 1011.",
          "Neither operand has its sign bit set, but the result does. The signed 4-bit maximum is 7, so the signed addition overflows."
        ]
      }
    ]
  },
  {
    id: "datapath",
    title: "Datapath & Control",
    lectures: [14, 15],
    priority: "foundation",
    summary: "Trace instructions through a single-cycle processor and set the controls.",
    notes: [
      {
        title: "Follow the values",
        body: "Fetch uses the PC to read instruction memory. The register file supplies source values, while the immediate generator reconstructs and extends the encoded immediate. The ALU operates on selected inputs. Data memory handles loads and stores, and a write-back mux selects the value that can update rd."
      },
      {
        title: "ALU and control signals",
        body: "Main control decodes the opcode and selects register write, memory access, ALU source, write-back source, and next-PC behavior. ALU control can combine an ALUOp category with funct3 and funct7 to select the operation. Identify what each mux connects before choosing its control value, since diagrams can number inputs differently."
      },
      {
        title: "Loads, stores, branches, and jumps",
        body: "A load computes rs1 + immediate, reads data memory, and writes its result to rd. A store computes the same kind of address and sends rs2 to memory with no register write. BEQ compares its sources and selects the branch target on equality. JAL needs a PC + 4 write-back path and a jump target. AUIPC needs a path from the PC and upper immediate to the adder result."
      },
      {
        title: "Single-cycle timing",
        body: "The clock period must accommodate the longest instruction path, even for shorter instructions in the same implementation. Ignoring implementation overhead, execution time equals instruction count × CPI × clock period. Frequency is the reciprocal of the clock period. A single-cycle design has CPI = 1 under the assumptions of the lecture model."
      }
    ],
    quiz: [
      {
        prompt: "Which value enters the register file's write-data port for LW?",
        options: ["Immediate offset", "The word returned by data memory", "PC + 4", "Address from the ALU"],
        answer: 1,
        explanation: "The ALU provides the address, and the memory data at that address becomes the load result."
      },
      {
        prompt: "Which controls are needed for SW in the basic datapath?",
        options: ["Register write enabled and memory write disabled", "Register write enabled and memory read enabled", "Both register and memory writes enabled", "Memory write enabled and register write disabled"],
        answer: 3,
        explanation: "SW updates data memory using rs2 and does not write a destination register."
      },
      {
        prompt: "For a BEQ implemented with a subtracting ALU, which signal indicates that the branch comparison succeeded?",
        options: ["Zero", "Carry out", "Memory write", "Register write"],
        answer: 0,
        explanation: "Equal operands subtract to zero, so the Zero flag signals equality."
      },
      {
        prompt: "Why can a single-cycle CPU with CPI = 1 still be slow?",
        options: ["CPI is the same thing as frequency", "It always needs five cycles per instruction", "Each clock period must cover the longest instruction path", "It uses an instruction register file"],
        answer: 2,
        explanation: "CPI counts cycles. The clock period determines the time taken by each cycle."
      },
      {
        prompt: "What must the datapath send to the register file for a JAL that writes rd?",
        options: ["The target address", "PC + 4", "The current value in rs1", "The instruction opcode"],
        answer: 1,
        explanation: "JAL saves the address after itself so a procedure can return to that location."
      },
      {
        prompt: "Which path is needed by AUIPC?",
        options: ["Data memory directly to instruction memory", "rs2 as the branch condition", "PC + 4 directly to data memory", "The current PC and shifted U-immediate to an adder"],
        answer: 3,
        explanation: "AUIPC writes the current instruction address plus its shifted upper immediate."
      }
    ],
    practice: [
      {
        prompt: "Trace sw x12, 20(x7) assuming x7 = 0x1000 and x12 = 0xCAFE0007. Give the ALU result, data-memory inputs, and register write setting.",
        answer: "ALU address 0x1014, memory write data 0xCAFE0007, memory write enabled, register write disabled.",
        steps: [
          "Read x7 and x12 from the register file. Decode the S-type immediate as 20, or 0x14.",
          "Select the immediate as the ALU's second operand. Add it to x7.",
          "Store x12 at that address, with no destination register write."
        ]
      },
      {
        prompt: "An idealized single-cycle CPU has a longest load path of 820 ps. Its add path is 410 ps. How long does a 2,000-instruction program take if it consists entirely of adds?",
        answer: "1.64 μs.",
        steps: [
          "The same clock must accommodate a load, so each add still uses an 820 ps cycle.",
          "With CPI = 1, multiply 2,000 by 820 ps to get 1,640,000 ps.",
          "One microsecond is 1,000,000 ps, giving 1.64 μs."
        ]
      }
    ]
  },
  {
    id: "pipeline",
    title: "Five-Stage Pipelining",
    lectures: [16, 17],
    priority: "bridge",
    summary: "Set up cycle diagrams and compare throughput, latency, and speedup.",
    notes: [
      {
        title: "The five stages",
        body: "IF fetches the instruction, ID decodes and reads registers, EX executes or computes an address, MEM accesses data memory when required, and WB writes an architectural register when required. The slides also use F, D, X, M, and W. An instruction can pass through a stage without using its main hardware."
      },
      {
        title: "Pipeline registers and control",
        body: "IF/ID, ID/EX, EX/MEM, and MEM/WB preserve information between stages. Carry a value, destination register number, or control bit through the pipeline until the instruction needs it. For example, an LW needs its destination register and register-write enable through WB, even though both were decoded much earlier."
      },
      {
        title: "Cycles, throughput, and latency",
        body: "An ideal k-stage single-issue pipeline finishes N instructions in N + k − 1 cycles, including fill and drain. Once full, it can finish one instruction per cycle. The latency of a single instruction is k cycles. The pipeline clock period is limited by its slowest stage plus pipeline-register overhead, so pipelining improves throughput without guaranteeing a shorter individual instruction."
      },
      {
        title: "Performance comparisons",
        body: "Draw a column for each cycle and a row for each instruction. For an ideal pipeline, move one stage right per instruction per cycle. Compare elapsed times using cycles × clock period. Speedup is old time divided by new time, and percent time reduction divides the time saved by the old time."
      }
    ],
    quiz: [
      {
        prompt: "In the standard five-stage pipeline, where does an LW calculate its effective address?",
        options: ["ID", "MEM", "EX", "WB"],
        answer: 2,
        explanation: "EX uses the ALU to add base and offset. MEM uses the address for the data transfer."
      },
      {
        prompt: "How many cycles do six independent instructions need in an ideal five-stage single-issue pipeline?",
        options: ["6", "10", "11", "30"],
        answer: 1,
        explanation: "The full sequence takes N + 5 − 1 cycles, so 6 + 4 = 10."
      },
      {
        prompt: "Why does each instruction's destination register number travel through pipeline registers?",
        options: ["Fetch chooses the next PC with rd", "Every destination register is a memory address", "It makes the register file wider", "WB needs the number for the instruction whose result has reached WB"],
        answer: 3,
        explanation: "Several instructions are active at once, so each result must stay paired with its own destination."
      },
      {
        prompt: "What is the steady-state throughput of an ideal single-issue five-stage pipeline after it fills?",
        options: ["One instruction per cycle", "Five completed instructions per cycle", "One completed instruction every five cycles", "Two completed instructions every three cycles"],
        answer: 0,
        explanation: "Up to five instructions can be in flight, but only one completes each cycle."
      },
      {
        prompt: "Stage delays are 90, 140, 110, 120, and 70 ps. The pipeline-register overhead is 15 ps per stage. What minimum clock period should the pipeline use?",
        options: ["121 ps", "140 ps", "155 ps", "545 ps"],
        answer: 2,
        explanation: "The slowest stage is 140 ps, and adding register overhead gives 155 ps."
      },
      {
        prompt: "In an ideal pipeline, instruction 1 is in WB in cycle 5. Where is instruction 3 in that cycle?",
        options: ["IF", "ID", "MEM", "EX"],
        answer: 3,
        explanation: "Instruction 3 enters IF in cycle 3 and reaches EX two cycles later."
      }
    ],
    practice: [
      {
        prompt: "Draw the five-stage timelines for four independent instructions, with the first instruction fetched in cycle 1. What stages are active in cycle 4, and when does the last instruction reach WB?",
        answer: "Cycle 4 contains I1 in MEM, I2 in EX, I3 in ID, and I4 in IF. I4 reaches WB in cycle 8.",
        steps: [
          "Write I1's stages across cycles 1–5. Start I2, I3, and I4 one cycle apart.",
          "With fill and drain, total cycles are 4 + 5 − 1 = 8.",
          "Read cycle 4 down the four instruction rows."
        ]
      },
      {
        prompt: "A single-cycle CPU has a 680 ps clock period. A five-stage pipeline runs at 170 ps. Ignoring hazards, compare execution time and speedup for 36 instructions. Also compare single-instruction latency.",
        answer: "Single-cycle time = 24.48 ns, pipelined time = 6.8 ns, speedup = 3.6×. Single-instruction latencies are 680 ps and 850 ps.",
        steps: [
          "The single-cycle CPU uses 36 × 680 ps = 24,480 ps.",
          "The pipeline uses (36 + 4) × 170 ps = 6,800 ps. The speedup is 24,480 ÷ 6,800 = 3.6.",
          "One instruction spends five pipeline cycles in flight, which is 5 × 170 ps = 850 ps."
        ]
      }
    ]
  },
  {
    id: "hazards",
    title: "Pipeline Hazards",
    lectures: [18, 19, 20],
    priority: "bridge",
    summary: "Identify stalls, forwarding paths, branch flushes, and prediction penalties.",
    notes: [
      {
        title: "Structural, data, and control hazards",
        body: "A structural hazard occurs when instructions need the same limited hardware at the same time. A data hazard occurs when timing threatens a needed value. RAW means a later instruction reads a result an earlier instruction writes. WAR and WAW are name dependencies that matter when reads or writes can occur out of order. A control hazard occurs when the correct next PC is still unknown."
      },
      {
        title: "Interlocks, bubbles, and forwarding",
        body: "Software can insert NOPs or schedule independent instructions between a producer and consumer. A hardware interlock can hold the PC and IF/ID register and inject a bubble downstream. Forwarding routes a result directly from a later pipeline stage to a consumer. When multiple in-flight writers match, select the newest older producer. A normal single-issue pipeline with full forwarding still needs one stall for adjacent LW and ALU use because the load value arrives at the end of MEM."
      },
      {
        title: "Branch handling",
        body: "A branch may stall fetch, resolve earlier, or let fetch proceed based on a prediction. On a misprediction, redirect the PC and flush younger wrong-path instructions before they change architectural state. A branch target buffer supplies candidate target addresses, while a direction predictor guesses taken versus not taken."
      },
      {
        title: "Direction prediction and CPI",
        body: "A one-bit predictor remembers the last outcome. A two-bit saturating counter has strongly and weakly taken and not-taken states. Taken increments, not taken decrements, and the state saturates at either end. For a simplified model, branch CPI overhead equals branch fraction × misprediction fraction × cycles per misprediction."
      }
    ],
    quiz: [
      {
        prompt: "Why can one shared memory port cause a structural hazard?",
        options: ["Two registers have matching names", "A branch changes the next PC", "The first instruction has not reached WB", "Instruction fetch and a data load can need the port in the same cycle"],
        answer: 3,
        explanation: "A single port cannot serve both requests in the same cycle under this setup."
      },
      {
        prompt: "In an ordinary five-stage pipeline with full forwarding, how many stall cycles does LW followed immediately by an ADD using the loaded register need?",
        options: ["0", "1", "2", "3"],
        answer: 1,
        explanation: "The load value arrives at the end of MEM. A single bubble delays the consumer's EX until forwarding can supply the value."
      },
      {
        prompt: "Two older instructions write x8 and a younger instruction uses x8. When both writers match a forwarding check, which result should the younger instruction receive?",
        options: ["The result from the most recent older writer", "The result from the writer that entered first", "The old register file value", "OR of the two results"],
        answer: 0,
        explanation: "The most recent older writer determines x8's architectural value for the consumer."
      },
      {
        prompt: "What should happen to younger instructions already fetched from the wrong path after a branch misprediction?",
        options: ["They should update the register file first", "They should restart the branch at their own PC", "They should be flushed", "They should stay in place until the incorrect path reaches WB"],
        answer: 2,
        explanation: "Recovery discards wrong-path instructions and restarts fetch along the correct path."
      },
      {
        prompt: "Branches are 25% of instructions. They mispredict 10% of the time and cost 4 cycles per miss. What does this add to CPI?",
        options: ["1", "0.10", "0.025", "0.40"],
        answer: 1,
        explanation: "Multiply 0.25 × 0.10 × 4 to get 0.10 extra cycles per instruction."
      },
      {
        prompt: "A two-bit saturating direction predictor is strongly taken. One not-taken outcome arrives. What will it predict next?",
        options: ["Not taken, because it always predicts the last outcome", "No prediction until a new target appears", "Not taken, because counters immediately jump to the opposite extreme", "Taken, because the counter moved only to weakly taken"],
        answer: 3,
        explanation: "A single not-taken outcome decrements strongly taken to weakly taken, which still predicts taken."
      }
    ],
    practice: [
      {
        prompt: "Use a five-stage pipeline with full ALU and load forwarding and separate instruction and data ports. Trace lw x8, 0(x2), add x9, x8, x4, xor x10, x9, x6. When are the three EX cycles and the last WB cycle?",
        answer: "The EX cycles are 3, 5, and 6. The last WB is in cycle 8.",
        steps: [
          "LW reaches EX in cycle 3 and returns its loaded value at the end of MEM in cycle 4.",
          "ADD would ordinarily reach EX in cycle 4. Insert one bubble so it enters EX in cycle 5 and receives the forwarded load result.",
          "XOR enters EX in cycle 6 and uses the prior ADD's forwarded result with no extra stall. XOR then reaches MEM in cycle 7 and WB in cycle 8."
        ]
      },
      {
        prompt: "Trace branch outcomes T, T, N, T, N for a one-bit predictor initially predicting N and a two-bit predictor initially weakly N. Give the miss counts.",
        answer: "One-bit predictor: 4 misses. Two-bit predictor: 3 misses.",
        steps: [
          "The one-bit predictions are N, T, T, N, T. Only the second prediction is correct.",
          "The two-bit predictions are N, T, T, T, T. The counter state after each outcome is weakly T, strongly T, weakly T, strongly T, weakly T.",
          "The two-bit predictor misses on outcomes 1, 3, and 5."
        ]
      },
      {
        prompt: "A pipeline's ideal CPI is 1. Branches are 15% of instructions, their miss rate is 20%, and every miss adds 3 cycles. In a separate event, 10% of all instructions incur exactly one load-use stall. Estimate total CPI if penalties do not overlap.",
        answer: "1.19 CPI.",
        steps: [
          "The branch cost is 0.15 × 0.20 × 3 = 0.09 cycles per instruction.",
          "The load-use cost is 0.10 × 1 = 0.10 cycles per instruction.",
          "Add both to the base CPI: 1 + 0.09 + 0.10 = 1.19."
        ]
      }
    ]
  }
];
