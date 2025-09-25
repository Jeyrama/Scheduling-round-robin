/*
Scheduling is how the processor decides which jobs (processes) get to use the processor and for how long. 
This can cause a lot of problems. 
Like a really long process taking the entire CPU and freezing all the other processes. 
One solution is Round-Robin, which today you will be implementing.

Round-Robin works by queuing jobs in a First In First Out fashion, but the processes are only given a short slice of time. 
If a processes is not finished in that time slice, it yields the proccessor and goes to the back of the queue.

For this Kata you will be implementing the
  function roundRobin(jobs, slice, index)

It takes in:
  1. "jobs" a non-empty positive integer array. It represents the queue and clock-cycles(cc) remaining till the job[i] is finished.
  2. "slice" a positive integer. It is the amount of clock-cycles that each job is given till the job yields to the next job in the queue.
  3. "index" a positive integer. Which is the index of the job we're interested in.

roundRobin returns:
  1. the number of cc till the job at index is finished.

Here's an example:
  roundRobin([10,20,1], 5, 0) 
  at 0cc [10,20,1] jobs[0] starts
  after 5cc [5,20,1] jobs[0] yields, jobs[1] starts
  after 10cc [5,15,1] jobs[1] yields, jobs[2] starts
  after 11cc [5,15,0] jobs[2] finishes, jobs[0] starts
  after 16cc [0,15,0] jobs[0] finishes

so:
  roundRobin([10,20,1], 5, 0) == 16

You can assume that the processor can switch jobs between cc so it does not add to the total time.
*/


// Solution

function roundRobin(jobs, slice, index){
  time=0;
  i=0;
  while (jobs[index]!==0){
    proc=Math.min(slice,jobs[i%jobs.length]);
    jobs[i%jobs.length]-=proc;
    time+=proc;
    i++;
  };
  return time;
}

// or

function roundRobin(jobs, slice, index)
{
  let queue = jobs; // copy the jobs array; use the copy to maintain our queue
  let totalCycles = 0;
  let didCompleteJob = false; // flag to determine when we've finished our job
  
  // While the intended job is not complete...
  while (!didCompleteJob)
  {
      // Iterate through each job in the queue...
      for (let job = 0; job < queue.length; job++)
      {
          // For each job in the queue, process the job by the number of cc's of the slice...
          for (let cycles = slice; cycles > 0; cycles--)
          {            
              // So long as the current job is not complete keep incrementing our total cycle
              // time and continue to process for the amount of time allotted by the slice.
              if (queue[job] > 0)
              {
                  totalCycles++;
                
                  // reduce the job's cycles count by 1
                  // splice(indexWhereChangeBegins, numOfElementsToReplace, theReplacementValue)
                  queue.splice(job, 1, queue[job] - 1);
                
              // Should the current job be completed during this cycle...
              } else 
              { 
                //...yield and move on to the next job
                break; 
              }
            
          } // end of cycles loop
        
        // check our finish condtions: if the job we're interested in is the current job being processed
        // and has been completed, then set our didCompleteJob flag to true and stop processing.
        if (job == index && queue[job] == 0)
        {
           didCompleteJob = true;
           break; // stop processing; break the loop now that our conditions are met
        }
        
      } // end of jobs loop
    
  } // end of while loop
  
  return totalCycles;
  
} // end of function