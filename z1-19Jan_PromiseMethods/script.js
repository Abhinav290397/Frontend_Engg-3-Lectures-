//Inbuilt functions in promises.(Refer Dec. lectures also).


const p1 = () => {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res({ info: "promise-1" });
    }, 2000);
  });
};

const p2 = () => {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res({ info: "promise-2" });
    }, 1000);
  });
};

const p3 = () => {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res({ info: "promise-3" });
    }, 3000);
  });
};

//1.Promise.all() - Either resolve all promise or give error even if a single promise is rejected.
//It is the most efficient way to deal with promises becoz  the promises runs parallely in this, not sequentially.
/*Promise.all([p1(), p2(), p3()])
  .then((data) => {
    console.log(data);
  })
  .catch((data) => {
    console.log(data);
  });*/

  //2.Promise.any() - It returns the promise which resolved first.If the promises are rejected it will go for next promise which is resolved.
  //If all promise are rejected then it will show aggregate error.
  /*Promise.any([p1(),p2(),p3()]).then((data) => {
    console.log(data);
  }).catch((data) => {
    console.log(data);
  });*/

  //Promise.race() - It will give the first promise which got settled (either resolved or rejected).
  /*Promise.race([p1(),p2(),p3()]).then((data) => {
    console.log(data);
  }).catch((data) => {
    console.log(data);
  });*/

  //Promise.allSettled() - It returns all the promisea either resolved or rejected.We dont need catch block for that.
  /*Promise.allSettled([p1(),p2(),p3()]).then((data) => {
    console.log(data);
  }).finally(() => {            //finally keyword 
    console.log("done");
  });  */                                                

