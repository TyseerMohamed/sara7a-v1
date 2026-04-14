export const findone = async ({
    model,
    select = "",
    filter = {},
    Options = {},
}) => {
    const doc = model.findone(filter);
    if(select.length){
        doc.select(select);
    }
    if (Options.populate){
        doc.populate(opations.populate)
    }
    if (Options.lean){
        doc.lean();
    }
    return await doc.exec ();
}

export const findById = async ({
    model,
    select = "",
    id,
    Options = {},
}) => {
    const doc = model.findById (id).select(select || "");
   
    if (Options.populate){
        doc.populate(opations.populate)
    }
    if (Options.lean){
        doc.lean();
    }
    return await doc.exec ();
}
export const find = async ({
    model,
    select = "",
    filter = {},
    Options = {},
}) => {
    const doc = model.find(filter).select(select || "");
   
    if (Options?.populate){
        doc.populate(opations.populate)
    }
    if (Options?.lean){
        doc.lean();
    }
    if (Options?.limit){
        doc.limit(opations.limit);
    }
    if (Options?.skip){
        doc.skip(opations.skip);
    }
    return await doc.exec ();
}

export const insertMany = async ({
    model,
    data
    
}) => {
  
    return await doc.exec (data);
}
export const create = async ({
    model,
    data = [],
    Options = {validateBeforeSave: true},
}) => {
    const [doc] =
     (await model.create(data,options)) || []
};
export const updateone = async ({
    model,
    filter = {},
    update,
    Options,
}) => {
   
    return await model.updateone(
    filter,
    {...update,$inc: {__v : 1}},
    opations,
    );
};
export const findoneAndUpdate = async ({
    model,
    filter = {},
    update,
    Options,
}) => {
   return await model.findoneAndUpdate(
    filter,
    {...update,$inc: {__v : 1}},
    {
        new:true,
        runValidators: true,
        ...opations,

    },
    );
};

export const findByIdAndUpdate = async ({
    model,
    id="",
    update,
    Options = {
        new:true,
        runValidators: true,
    },
}) => {
   return await model.findByIdAndUpdate(
    id,
    {...update,$inc: {__v : 1}},
       opations,
    );
};
export const deleteOne = async ({
    model,filter={}
    
}) => {
  
    return await model.deleteOne (filter);
};

export const deleteMany = async ({
    model,filter={}
    
}) => {
  
    return await model.deleteMany (filter);
};
export const findoneAndDelete = async ({
    model,filter={}
    
}) => {
  
    return await model.findoneAndDelete(filter);
};






