---
translation: en
---

## In one sentence

Backpropagation had mathematical and computational antecedents before its popularization for neural network training. The 1986 paper by David Rumelhart, Geoffrey Hinton and Ronald Williams helped demonstrate its significance for learning internal representations.

## The fundamental problem of neural networks

The limitations of single-layer perceptrons were discussed in Minsky and Papert's 1969 book Perceptrons. Multilayer networks could represent nonlinear relationships such as XOR, but training hidden layers posed an important problem.

If the output is wrong, how should the weights in intermediate layers be adjusted? The learning procedure must connect a change in each weight to the final objective.

Backpropagation provides a method for computing these gradients by applying the chain rule through the network. An optimization algorithm uses the gradients to update weights.

## Paul Werbos and early work

Paul Werbos discussed related methods in his 1974 Harvard doctoral thesis, Beyond Regression. Backpropagation has a longer history connected to differentiation, optimization and control theory. It is therefore more precise to describe Werbos as an important early contributor than to attribute the entire technique to a single inventor.

Early work did not immediately produce widespread adoption in neural network research.

## The influential 1986 paper

On October 9, 1986, Rumelhart, Hinton and Williams published [Learning representations by back-propagating errors](https://doi.org/10.1038/323533a0) in Nature. The paper presented a learning procedure that adjusts connection weights to reduce the difference between desired and actual outputs.

Its significance included a clear explanation and examples of hidden units learning useful internal features. It made the method more widely accessible to researchers.

The mathematical idea is to calculate how the objective changes with respect to the network's weights, working backward from the output through intermediate operations.

## What backpropagation made possible

Multilayer networks could be trained to learn representations that simpler models could not capture. XOR is a familiar teaching example. Learned intermediate features became important for later applications to images, speech and language.

Backpropagation is a gradient computation method, not a guarantee that training will find a satisfactory solution.

## The remaining problem: vanishing gradients

In deep networks, gradients can become small as they pass through successive layers, especially with certain activation functions and initialization schemes. This can make earlier layers difficult to train.

Later research explored improved initialization, activation functions, pretraining, architectural changes and optimization techniques. Deep belief networks and rectified linear units were among the developments that contributed to renewed interest in deep learning. No single technique eliminated all training difficulties.

## Hinton's continued research

Hinton continued working on neural networks across periods of changing research interest. His work was recognized by the 2024 Nobel Prize in Physics, shared with John Hopfield. This recognition concerns contributions to machine learning with artificial neural networks, rather than sole invention of backpropagation.

## Key points

- Backpropagation has multiple historical antecedents, including Werbos's 1974 work.
- The 1986 paper was an influential demonstration of learning internal representations.
- Gradients computed by backpropagation guide weight updates through an optimizer.
- Vanishing gradients and other optimization difficulties motivated subsequent research.

## Related reading

- [ImageNet and AlexNet in 2012 (Korean)](/blog/ai-history/deep-learning-revolution-2012/)
- [The perceptron and the first AI winter (Korean)](/blog/ai-history/perceptron-and-first-ai-winter/)
- [Scaling laws (Korean)](/blog/ai-history/llm-scaling-law/)
