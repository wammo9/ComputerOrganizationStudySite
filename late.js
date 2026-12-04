export const late = [
  {
    id: 'advanced',
    title: 'Advanced pipelines and traps',
    lectures: '31',
    priority: 'final',
    summary: 'Follow multicycle instructions through the pipeline and preserve architectural state when a trap occurs.',
    notes: [
      {
        title: 'Multiplier latency and throughput',
        body: 'A four-stage pipelined multiplier takes four execute cycles per result. Once full, it can accept a new multiply and deliver a prior product each cycle. A separate multiplier path can overlap with instructions on the integer path.',
      },
      {
        title: 'Three checks for mixed-latency operations',
        body: 'A RAW dependency waits until the producer can supply its result. A single writeback port can create a structural hazard when results from different paths arrive together. A younger, faster write to the same destination must preserve program order to avoid a WAW hazard.',
      },
      {
        title: 'Exceptions and interrupts',
        body: 'A synchronous exception arises from the current instruction, such as a page fault, illegal instruction, or environment call. An interrupt arrives independently of the current instruction, such as a timer interrupt or device completion. Both transfer control to privileged code.',
      },
      {
        title: 'RISC-V trap handling',
        body: 'In the supervisor-mode examples, SCAUSE identifies the reason and SEPC records the PC at the trap boundary. The handler can repair a restartable page fault and retry the instruction, report an unrecoverable error, or handle an interrupt. Vectored interrupts can select an entry using the interrupt cause.',
      },
      {
        title: 'Precise exceptions',
        body: 'The visible machine state matches execution up to a specific instruction boundary. Older instructions may finish, the faulting instruction leaves no architectural effect, and younger instructions are discarded. Carry fault information with its instruction and handle the oldest relevant fault first.',
      },
      {
        title: 'Imprecise exceptions',
        body: 'With an imprecise trap, the state may not identify one clean instruction boundary. The handler may need extra work to determine which instructions finished and which to retry.',
      },
    ],
    quiz: [
      {
        prompt: 'A four-stage multiplier can accept one operation every cycle. What does this tell you?',
        options: ['Every product takes one cycle', 'Multiplier latency is four cycles and its steady-state throughput is one product per cycle', 'A second multiply must wait four cycles before it starts', 'The integer ALU also takes four cycles'],
        answer: 1,
        explanation: 'Four stages determine latency. Pipelining allows different operations to occupy those stages simultaneously.',
      },
      {
        prompt: 'A multiply and an independent add both need the only register-file write port in cycle 9. Which hazard occurs?',
        options: ['Control hazard', 'RAW dependency', 'WAW dependency', 'Structural hazard'],
        answer: 3,
        explanation: 'The two operations need the same hardware resource at the same time, even if they write different registers.',
      },
      {
        prompt: 'An older multiply and a younger add both write x12. The add could finish first. Which dependency must hardware handle?',
        options: ['WAW', 'RAW', 'WAR', 'Memory aliasing'],
        answer: 0,
        explanation: 'This is a write-after-write dependency. The final x12 must be the younger add’s result.',
      },
      {
        prompt: 'Which event is a synchronous exception tied to a particular instruction?',
        options: ['Network adapter completion', 'Timer tick', 'Page fault on a load', 'Keyboard interrupt'],
        answer: 2,
        explanation: 'The load itself caused the page fault. Device completions and timer ticks can occur independently of the current instruction.',
      },
      {
        prompt: 'Which RISC-V supervisor register tells the handler why the trap occurred?',
        options: ['SEPC', 'SCAUSE', 'The current instruction’s destination register', 'The PC of the handler'],
        answer: 1,
        explanation: 'SCAUSE records the trap cause. SEPC records the PC associated with the interruption or exception.',
      },
      {
        prompt: 'An older load reports a page fault in MEM while a younger instruction reports an illegal opcode in ID. Which should the processor handle first?',
        options: ['The illegal opcode because it appeared in decode', 'Both as simultaneous independent traps', 'Whichever has the smaller cause code', 'The older load’s page fault'],
        answer: 3,
        explanation: 'The precise exception model selects the oldest faulting instruction and discards younger work so the architectural state follows program order.',
      },
      {
        prompt: 'What must hold at a precise synchronous exception?',
        options: ['Younger instructions have no architectural effects', 'Every older instruction must be discarded', 'The faulting instruction must write its normal destination', 'Every pipeline stage must hold an exception code'],
        answer: 0,
        explanation: 'Architectural state matches sequential execution up to the fault. Older work may complete, while the faulting and younger instructions cannot commit effects.',
      },
      {
        prompt: 'The OS successfully brings in a missing page for a faulting load. Where should it normally resume?',
        options: ['At the oldest completed instruction', 'At the start of the program', 'At the faulting load recorded in SEPC', 'At the instruction after the load'],
        answer: 2,
        explanation: 'The original load still needs to complete. Restoring the faulting PC lets it run again after the handler repairs the translation.',
      },
    ],
    practice: [
      {
        prompt: 'A multiply starts P0 in cycle 3, moves through P1, P2, and P3, then writes back. A dependent add needs its operand at the start of EX. A P3-to-EX path can deliver the product in the cycle after P3. When can the add first enter EX, and how many cycles is that after its unstalled EX in cycle 4?',
        answer: 'EX in cycle 7, three cycles later.',
        steps: [
          'The multiply occupies P0, P1, P2, and P3 in cycles 3, 4, 5, and 6.',
          'The product becomes ready at the end of cycle 6 and can be forwarded to EX in cycle 7.',
          'Subtract the unstalled EX cycle of 4 from the actual EX cycle of 7 to get a three-cycle delay.',
        ],
      },
      {
        prompt: 'A multiply writes x9 in cycle 10. A younger integer instruction writing x9 would normally write back in cycle 8. Assume one write port, no register renaming, in-order architectural writes, and that the younger write may be delayed. What is its earliest legal writeback cycle, and why?',
        answer: 'Cycle 11. The WAW dependency and the single write port prevent earlier writeback.',
        steps: [
          'The younger write must be the last architectural write to x9.',
          'Writing in cycle 8 would let the older multiply overwrite the younger result.',
          'Cycle 10 is occupied by the multiply, so the earliest legal younger write is cycle 11.',
        ],
      },
      {
        prompt: 'A load at 0x104 faults in MEM. An older add at 0x100 is in WB, a younger store at 0x108 is in EX, and an instruction at 0x10C is in ID. Assuming a precise supervisor-mode trap, describe architectural effects, the saved PC, and what happens once the OS fixes the missing page.',
        answer: 'The older add may commit. The load and younger work produce no architectural effects. SEPC is 0x104, and the load is retried.',
        steps: [
          'The add is older than the fault, so its architectural result belongs in the precise state.',
          'The faulting load does not update its destination. The store and instruction at 0x10C are squashed before they change architectural state.',
          'SEPC holds 0x104 and SCAUSE records the load page fault. After repairing the mapping, the handler returns to 0x104.',
        ],
      },
    ],
  },
  {
    id: 'ilp',
    title: 'Instruction-level parallelism',
    lectures: '32, 34',
    priority: 'final',
    summary: 'Schedule instructions for dual issue, count cycles, and explain how out-of-order issue and speculation keep hardware busy.',
    notes: [
      {
        title: 'Issue width and slots',
        body: 'A single-issue pipeline can start at most one instruction per cycle. A dual-issue machine can start at most two, subject to dependencies and available functional units. The lecture’s static RISC-V packet has one ALU/branch slot and one load/store slot.',
      },
      {
        title: 'Static and dynamic multiple issue',
        body: 'Static issue has the compiler assemble legal packets and pad unused slots when required. Dynamic issue has hardware form groups at runtime and account for interlocks. A dynamic multiple-issue processor can still issue in program order.',
      },
      {
        title: 'Scheduling with bypasses',
        body: 'For each source, locate the instruction that produces it and the stage where the consumer needs it. An ALU result may forward into EX the next cycle. Store data can arrive at MEM when MEM-to-MEM forwarding is supported. A load feeding the immediately following EX stage typically needs one stall with the classic five-stage timing.',
      },
      {
        title: 'Loop unrolling',
        body: 'Copy several iterations into one loop body, use separate registers for independent temporaries, update pointers for all copies, and handle leftover iterations. Unrolling reduces branch and pointer overhead per original iteration and exposes more independent instructions, at the cost of code size and register pressure.',
      },
      {
        title: 'Dynamic scheduling',
        body: 'An out-of-order design can dispatch instructions to a waiting buffer in order and issue any eligible instruction when its operands and functional unit are ready. In-order retirement in a precise design preserves sequential architectural effects even when execution completes out of order.',
      },
      {
        title: 'Speculation and recovery',
        body: 'A processor can predict a branch direction or whether a load conflicts with an older store. It validates the prediction before making the speculative results architectural and squashes or replays work on a bad guess. A fault from wrong-path work is suppressed. Microarchitectural changes such as cache state may outlive a squash.',
      },
    ],
    quiz: [
      {
        prompt: 'In the lecture’s static two-slot RISC-V packet, which independent pair fits?',
        options: ['Two loads', 'An ALU add and a store', 'A branch and an ALU add', 'Two stores'],
        answer: 1,
        explanation: 'The packet can use one ALU/branch slot and one load/store slot in the same cycle.',
      },
      {
        prompt: 'Who decides which instructions form a packet in a static multiple-issue machine?',
        options: ['The compiler', 'The register file', 'The OS interrupt handler', 'The data cache'],
        answer: 0,
        explanation: 'The compiler packs compatible instructions before execution. A dynamic machine forms issue groups in hardware.',
      },
      {
        prompt: 'Two independent loads are next in the stream. The dual-issue core has one load/store slot per cycle. Why can the loads not issue together?',
        options: ['One load always depends on the other', 'Every dual-issue machine requires a branch in each packet', 'They compete for the same issue resource', 'Loads always serialize behind the instruction cache'],
        answer: 2,
        explanation: 'One memory issue slot means an issue bandwidth limit even if the instructions are independent.',
      },
      {
        prompt: 'What transformation most directly exposes independent operations across adjacent loop iterations?',
        options: ['Replacing every arithmetic instruction with a load', 'Adding one branch per instruction', 'Using the same temporary register for every copied iteration', 'Unrolling the loop and giving independent temporaries distinct registers'],
        answer: 3,
        explanation: 'More instructions are visible together, and separate temporaries avoid artificial dependencies between copies.',
      },
      {
        prompt: 'An older instruction is waiting for an operand. A younger instruction has all operands and an available functional unit. Which feature can let the younger instruction execute first?',
        options: ['Out-of-order issue', 'A one-entry instruction buffer', 'Single-cycle retirement', 'Fixed-position static packets'],
        answer: 0,
        explanation: 'Out-of-order scheduling can select a ready younger instruction while keeping architectural retirement in order in a precise design.',
      },
      {
        prompt: 'A load executes before an older store’s address is known. The store later resolves to the same address. What should happen to a speculative load that read the old value?',
        options: ['Keep the old value if the load finished first', 'Replay the load or squash and reexecute the affected work', 'Mark both instructions as committed', 'Disable address translation'],
        answer: 1,
        explanation: 'The speculation was incorrect. The architecture must give the load the value consistent with the older store.',
      },
      {
        prompt: 'A predicted branch was wrong and a younger wrong-path load faulted. What should happen to that fault?',
        options: ['Take the load fault before recovering the branch', 'Deliver the fault after the correct path finishes', 'Discard the fault with the wrong-path instruction', 'Restart the program unconditionally'],
        answer: 2,
        explanation: 'Wrong-path instructions never become part of the architectural instruction stream, so their exceptions are suppressed.',
      },
      {
        prompt: 'Why is speedup generally less than the issue width?',
        options: ['Every wider pipeline must use a slower clock', 'Issue width only applies to fetch', 'Issuing two instructions requires them to have identical dependency chains', 'Dependencies, slot conflicts, and branch recovery can leave slots unused'],
        answer: 3,
        explanation: 'Peak issue rate assumes there is enough ready work of the right types. Real programs often cannot use every slot.',
      },
    ],
    practice: [
      {
        prompt: 'Compare single issue and dynamic in-order dual issue for I1 add x5,x1,x2, I2 lw x8,0(x3), I3 xor x6,x5,x4, I4 sw x8,8(x3), I5 add x10,x6,x7, I6 lw x11,16(x3). Both use F/D/X/M/W with full bypassing, including load MEM to next-cycle store MEM and WB-to-EX forwarding for store data. The dual machine can pair an ALU op with a memory op when there is no same-cycle dependency, with sufficient register ports and no cache misses. F is cycle 1 for the first instruction. Give stage cycles, key bypasses, and total cycles.',
        answer: 'Single issue takes 10 cycles. Dual issue takes 7 cycles, for a speedup of 10/7 at the same clock rate.',
        steps: [
          'Single-issue F/D/X/M/W cycles: I1 1/2/3/4/5, I2 2/3/4/5/6, I3 3/4/5/6/7, I4 4/5/6/7/8, I5 5/6/7/8/9, I6 6/7/8/9/10. The store has no register write in W.',
          'Dual-issue cycles: I1 and I2 use 1/2/3/4/5, I3 and I4 use 2/3/4/5/6, and I5 and I6 use 3/4/5/6/7. Every pair has one ALU operation and one memory operation.',
          'In dual issue, I1 supplies x5 from X3 to I3 X4, I2 supplies x8 from M4 to I4 M5, and I3 supplies x6 from X4 to I5 X5. There is no branch or resource conflict.',
          'In single issue, I1 forwards x5 from W5 to I3 X5, I2 forwards x8 from W6 into I4 X6 for the store in M7, and I3 forwards x6 from W7 to I5 X7.',
        ],
      },
      {
        prompt: 'A loop updates an array of 32-bit words and executes one pointer increment and one branch per original iteration. Unroll by four. What is the new pointer step, which offsets address the four elements, and how many pointer increments and branches are saved per complete group?',
        answer: 'Advance 16 bytes. Use offsets 0, 4, 8, and 12. Save three pointer increments and three branches per group.',
        steps: [
          'A 32-bit word occupies four bytes, so four successive elements begin at offsets 0, 4, 8, and 12.',
          'Advance the shared pointer by four words, or 16 bytes, after the group.',
          'One pointer increment and one branch replace four of each. Use separate temporaries where appropriate and handle 0–3 residual elements.',
        ],
      },
      {
        prompt: 'After in-order dispatch, an older divide waits for x1, an independent add is ready, and a younger instruction reads the add’s result. Assume an out-of-order issue buffer, free functional units, in-order retirement, and an unmet divide operand for several cycles. Which work can proceed?',
        answer: 'The add can execute, then its consumer can execute when the add result is ready. Neither younger instruction can retire before the older divide.',
        steps: [
          'An issue buffer can choose ready operations independently of program order.',
          'The add’s consumer still has a true dependency and waits until the add produces the value.',
          'In-order retirement preserves the architectural boundary even when the younger operations finish before the divide.',
        ],
      },
    ],
  },
  {
    id: 'io',
    title: 'I/O, storage, and DMA',
    lectures: '33, 35',
    priority: 'final',
    summary: 'Compute device and CPU overhead, choose a transfer method, and reason about DMA and cache coherence.',
    notes: [
      {
        title: 'Device performance',
        body: 'Latency measures time for one operation. Bandwidth measures data transferred per unit time. HDD access time includes seek, rotational delay, transfer, and controller delay. Average rotational delay is about half a revolution. SSDs avoid mechanical seek and rotation.',
      },
      {
        title: 'RAID and accelerators',
        body: 'Striping spreads data over disks for parallel access. Redundancy can come from mirroring or parity, depending on the RAID level. A discrete accelerator typically uses a host interconnect and its own memory, while integrated accelerators may share system memory. Data movement can dominate total runtime.',
      },
      {
        title: 'Interconnects',
        body: 'Bus width, address/data multiplexing, timing, and arbitration shape latency and throughput. A synchronous bus uses a shared clock, an asynchronous bus can use request/acknowledge handshakes, and split transactions let other work use the interconnect while a request is outstanding. Arbitration selects the next bus master.',
      },
      {
        title: 'Device registers and software',
        body: 'Device status, control, and data registers let software communicate with a device. Memory-mapped I/O assigns these registers addresses that loads and stores can access. A separate I/O address space can use special instructions.',
      },
      {
        title: 'Polling, interrupts, and DMA',
        body: 'Polling repeatedly checks readiness. Interrupts let the device signal when it needs attention. DMA lets a controller move blocks directly between a device and memory after CPU setup, usually with completion notification. CPU overhead fraction is events per second times cycles per event divided by CPU cycles per second.',
      },
      {
        title: 'DMA addresses and coherence',
        body: 'Physical DMA requests use physical addresses. Virtual DMA uses translation, which can let transfers cross virtual page boundaries. If DMA reads data held dirty in a CPU cache, write it back before a noncoherent transfer. If DMA writes into memory, invalidate stale CPU copies before software uses the result, with ordering coordinated by the driver. Coherent hardware can handle these visibility requirements.',
      },
    ],
    quiz: [
      {
        prompt: 'What is the average rotational delay of a 6000 RPM disk?',
        options: ['1 ms', '5 ms', '10 ms', '100 ms'],
        answer: 1,
        explanation: '6000 RPM is 100 revolutions per second, so one revolution averages 10 ms and half a revolution averages 5 ms.',
      },
      {
        prompt: 'What is the difference between latency and bandwidth?',
        options: ['Latency is transfer capacity and bandwidth is seek time', 'Bandwidth applies only to SSDs', 'Higher bandwidth guarantees smaller latency for every operation', 'Latency is time per operation and bandwidth is data per unit time'],
        answer: 3,
        explanation: 'A device or interconnect can have high bandwidth while individual requests still experience high startup latency.',
      },
      {
        prompt: 'Which RAID technique spreads blocks across disks to exploit parallel access?',
        options: ['Striping', 'Interrupt dispatch', 'Mirroring only', 'Address multiplexing'],
        answer: 0,
        explanation: 'Striping distributes blocks. Fault tolerance depends on the RAID level and requires redundancy beyond basic striping.',
      },
      {
        prompt: 'What is arbitration needed for on a shared bus with multiple masters?',
        options: ['Choosing virtual page size', 'Translating machine code into assembly', 'Choosing which requester gets the bus next', 'Writing every transfer to all devices'],
        answer: 2,
        explanation: 'The CPU and DMA controllers can be competing bus masters, so a rule selects which request may use the shared bus next.',
      },
      {
        prompt: 'How does software typically access a device register under memory-mapped I/O?',
        options: ['Only by polling through its own private RAM', 'With a load or store to the device register’s assigned address', 'Only with a disk seek command', 'With a CPU cache line eviction'],
        answer: 1,
        explanation: 'The system decodes the designated address as a device register access.',
      },
      {
        prompt: 'A device produces occasional notifications while the CPU has other work to do. Which mechanism avoids repeated readiness checks?',
        options: ['Busy polling', 'A larger disk stripe', 'Clock-frequency scaling', 'Device interrupts'],
        answer: 3,
        explanation: 'The CPU can do other work until the device signals an interrupt.',
      },
      {
        prompt: 'Why does DMA reduce CPU overhead for high-volume transfers?',
        options: ['The controller handles movement of whole blocks after CPU setup', 'It eliminates all bus traffic', 'Each byte no longer needs a memory address', 'It performs every transfer through a CPU register'],
        answer: 0,
        explanation: 'DMA amortizes CPU setup and completion work across many bytes, while a controller handles bus access and data movement.',
      },
      {
        prompt: 'A noncoherent DMA controller will read a buffer that the CPU recently modified. The latest version is dirty in the CPU cache. What is needed before the transfer?',
        options: ['Only an invalidation that discards the dirty data', 'A reboot of the device', 'A writeback so memory contains the latest data', 'Another CPU read from the cache'],
        answer: 2,
        explanation: 'The device reads memory directly, so the dirty CPU data must reach memory first.',
      },
    ],
    practice: [
      {
        prompt: 'Estimate mean HDD read latency for a 32,000-byte read at 64 MB/s, using decimal units. The disk spins at 6000 RPM, average seek is 5 ms, and controller overhead is 0.5 ms.',
        answer: '11 ms.',
        steps: [
          '6000 RPM is 100 revolutions per second. Mean rotational delay is half of the 10 ms revolution time, or 5 ms.',
          'Transfer takes 32,000 ÷ 64,000,000 seconds, which equals 0.5 ms.',
          'Add seek, rotation, transfer, and controller delay: 5 + 5 + 0.5 + 0.5 = 11 ms.',
        ],
      },
      {
        prompt: 'A device provides exactly 8,000,000 bytes per second. Programmed polling handles 32 bytes per check at 200 CPU cycles each. DMA handles blocks of 8,000 bytes with 2,000 CPU cycles of setup and completion per block. The processor runs at 1 GHz. Compare CPU overhead, excluding the programmed transfer instructions themselves.',
        answer: 'Polling uses 5% of CPU cycles. DMA uses 0.2%.',
        steps: [
          'Polling requires 8,000,000 ÷ 32 = 250,000 checks per second. That costs 50,000,000 CPU cycles per second.',
          'DMA requires 8,000,000 ÷ 8,000 = 1,000 block transfers per second. That costs 2,000,000 CPU cycles per second.',
          'Divide each overhead by the 1,000,000,000 available CPU cycles per second and convert to percentages.',
        ],
      },
      {
        prompt: 'With noncoherent DMA, a CPU fills a transmit buffer and gives it to a device. Later the device writes a separate receive buffer that has stale clean lines in the CPU cache. What cache maintenance is needed for each direction?',
        answer: 'Write back dirty transmit lines before the device reads. Invalidate stale receive lines before the CPU consumes the incoming data.',
        steps: [
          'The transmit buffer has newer CPU data than memory. The device needs the latest data to reach memory before reading it.',
          'The device updates memory for the receive buffer. Cached old copies are stale once the transfer finishes.',
          'The driver coordinates device completion and cache maintenance so CPU reads happen after incoming data is visible.',
        ],
      },
    ],
  },
  {
    id: 'power',
    title: 'Power, energy, and performance',
    lectures: '36',
    priority: 'final',
    summary: 'Quantify the cost of voltage and frequency and compare performance with energy efficiency.',
    notes: [
      {
        title: 'Dynamic and static power',
        body: 'Switching charges and discharges capacitance. The lecture model for dynamic power is Pdynamic = ½ C V² f, with effective capacitance capturing the switching being modeled. Leakage contributes Pstatic = I × V, even when logic is idle. Add the two for total power.',
      },
      {
        title: 'Energy and delay',
        body: 'For constant average power, energy in joules equals power in watts times duration in seconds. Energy-delay product is energy times execution time. Lower energy, shorter runtime, and lower energy-delay product can favor different designs.',
      },
      {
        title: 'Frequency and voltage',
        body: 'At fixed voltage and activity, dynamic power scales linearly with frequency and quadratically with voltage. For fixed cycles, lowering frequency alone leaves idealized dynamic energy unchanged and can increase leakage energy by extending runtime. Dynamic voltage and frequency scaling lowers voltage when slower switching can still meet timing.',
      },
      {
        title: 'Dennard scaling and the power wall',
        body: 'Ideal Dennard scaling kept power density roughly constant as dimensions and voltage shrank. As voltage scaling became harder and leakage grew, higher clock rates ran into power and cooling limits. Designs use techniques such as low-power states and turning off inactive cores.',
      },
      {
        title: 'Core design tradeoffs',
        body: 'The lecture contrasts the simpler in-order Cortex-A53 with an out-of-order Core i7 and uses big.LITTLE to illustrate pairing higher-performance cores with more efficient cores. Compare actual workload duration and energy rather than relying only on a power or frequency figure.',
      },
    ],
    quiz: [
      {
        prompt: 'With capacitance and frequency fixed, what happens to dynamic power if supply voltage is halved?',
        options: ['It halves', 'It is unchanged', 'It falls to one-quarter', 'It doubles'],
        answer: 2,
        explanation: 'Dynamic power scales with voltage squared. (1/2)² = 1/4.',
      },
      {
        prompt: 'A circuit draws 2 mA of leakage at 1 V while idle. What leakage power does it draw?',
        options: ['0 mW', '2 mW', '0.2 W', '2 W'],
        answer: 1,
        explanation: 'Static power is current times voltage, so 2 mA × 1 V = 2 mW.',
      },
      {
        prompt: 'An operation runs at a steady 6 W for 3 seconds. How much energy does it use?',
        options: ['2 J', '9 J', '12 J', '18 J'],
        answer: 3,
        explanation: 'Energy is power times duration. 6 joules per second × 3 seconds = 18 joules.',
      },
      {
        prompt: 'At fixed voltage, assume an operation takes a fixed number of cycles and leakage is negligible. What happens to dynamic energy when frequency is halved?',
        options: ['It stays the same', 'It halves', 'It doubles', 'It falls to one-quarter'],
        answer: 0,
        explanation: 'Dynamic power halves and time doubles, so their product stays the same in this model.',
      },
      {
        prompt: 'What did ideal Dennard scaling preserve as transistors shrank?',
        options: ['A fixed number of transistors per chip', 'Power density', 'A fixed clock speed', 'A fixed supply voltage'],
        answer: 1,
        explanation: 'Reducing dimensions and voltage together made it possible to increase transistor density without increasing power per unit area under the ideal model.',
      },
      {
        prompt: 'Why can lowering voltage require a lower clock rate?',
        options: ['Memory addresses become shorter', 'The operating system must reload every instruction', 'The cache loses all tags', 'Transistors switch more slowly, reducing timing margin'],
        answer: 3,
        explanation: 'The lower supply voltage can increase gate delay, so the design may require a longer clock period to meet timing.',
      },
      {
        prompt: 'Run A uses 12 J and takes 1 s. Run B uses 8 J and takes 2 s. Which has lower energy-delay product?',
        options: ['Run B', 'Both equal 12 J·s', 'Run A', 'Neither can be compared without its supply voltage'],
        answer: 2,
        explanation: 'Run A has 12 J·s and Run B has 16 J·s. The shorter runtime offsets the higher energy under this metric.',
      },
      {
        prompt: 'What is the purpose of pairing big and little CPU cores?',
        options: ['Give demanding work a fast core and use a more efficient core when performance needs are lower', 'Make all instructions take exactly one cycle', 'Increase the supply voltage of an idle core', 'Replace caches with DMA controllers'],
        answer: 0,
        explanation: 'Different cores offer different performance and energy tradeoffs. Scheduling can choose the core type that suits the workload.',
      },
    ],
    practice: [
      {
        prompt: 'A fixed-cycle workload runs at 2 GHz and 1.0 V, with 10 W dynamic power. It is moved to 1 GHz and 0.8 V. Assume unchanged effective capacitance and negligible leakage. Find the new dynamic power, runtime ratio, and dynamic energy ratio.',
        answer: 'Dynamic power is 3.2 W. Runtime doubles. Dynamic energy is 64% of the original.',
        steps: [
          'The power ratio is (0.8 ÷ 1.0)² × (1 ÷ 2) = 0.32. Multiply 10 W by 0.32 to get 3.2 W.',
          'The work still needs the same cycles, so halving frequency doubles duration.',
          'The energy ratio is the power ratio times the duration ratio: 0.32 × 2 = 0.64.',
        ],
      },
      {
        prompt: 'At its original frequency, a processor spends 1 second on a task and draws 8 W dynamic power plus 2 W static power. It then runs at half the frequency with the same voltage, static power, and number of cycles. Compare total energy.',
        answer: 'Original energy is 10 J. Lower-frequency energy is 12 J.',
        steps: [
          'Original energy is (8 W + 2 W) × 1 s = 10 J.',
          'At half the frequency, dynamic power falls to 4 W and time grows to 2 s. Static power remains 2 W.',
          'New energy is (4 W + 2 W) × 2 s = 12 J. Dynamic energy stays at 8 J, while leakage energy rises from 2 J to 4 J.',
        ],
      },
      {
        prompt: 'Core H finishes a task in 2 seconds at an average 9 W. Core L finishes it in 3 seconds at 5 W. Calculate each core’s energy and energy-delay product, and identify the winner under each metric.',
        answer: 'Core L uses less energy (15 J versus 18 J). Core H has lower delay (2 s versus 3 s) and lower energy-delay product (36 J·s versus 45 J·s).',
        steps: [
          'Core H uses 9 × 2 = 18 J. Its energy-delay product is 18 × 2 = 36 J·s.',
          'Core L uses 5 × 3 = 15 J. Its energy-delay product is 15 × 3 = 45 J·s.',
          'An energy-only objective favors Core L for this workload. An energy-delay-product objective favors Core H.',
        ],
      },
    ],
  },
];
