declare module '@huggingface/inference' {
    export class InferenceClient {
        constructor(token?: string)
        
        textToImage(options: {
            provider?: string
            model: string
            inputs: string
            parameters?: {
                num_inference_steps?: number
                [key: string]: any
            }
        }): Promise<Blob>
    }
}



