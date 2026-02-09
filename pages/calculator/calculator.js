// pages/calculator/calculator.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    // 模型配置
    modelType: 'custom',
    modelParams: 15,
    precision: 'fp8',
    contextLength: 65536,
    
    // 性能需求
    concurrent: 1,
    kvCacheOpt: 'mla',
    kvPerToken: 70,
    latency: 'medium',
    
    // 结果显示控制
    showResults: false,
    
    // 计算结果
    modelMemory: '-',
    kvMemory: '-',
    totalMemory: '-',
    recommendMemory: '-',
    tokenSpeed: '-',
    throughput: '-',
    bandwidth: '-',
    bestSolution: {},
    gpuOptions: [],
    formulaDetail: '',
    warningMsg: '',
    
    // 模型类型选项
    modelTypes: [
      { value: 'custom', name: '自定义模型' },
      { label: 'Qwen系列' },
      { value: 'qwen-0.5b', name: 'Qwen 0.5B' },
      { value: 'qwen-1.5b', name: 'Qwen 1.5B' },
      { value: 'qwen-3b', name: 'Qwen 3B' },
      { value: 'qwen-7b', name: 'Qwen 7B' },
      { value: 'qwen-14b', name: 'Qwen 14B' },
      { value: 'qwen-32b', name: 'Qwen 32B' },
      { value: 'qwen-72b', name: 'Qwen 72B' },
      { value: 'qwen-110b', name: 'Qwen 110B' },
      { value: 'qwen-32b', name: 'Qwen 32B' },
      { value: 'qwen-72b', name: 'Qwen 72B' },
      { value: 'qwen-110b', name: 'Qwen 110B' },
      { label: 'DeepSeek系列' },
      { value: 'deepseek-1.3b', name: 'DeepSeek 1.3B' },
      { value: 'deepseek-7b', name: 'DeepSeek 7B' },
      { value: 'deepseek-16b', name: 'DeepSeek 16B' },
      { value: 'deepseek-67b', name: 'DeepSeek 67B' },
      { value: 'deepseek-236b', name: 'DeepSeek-V2 236B' },
      { value: 'deepseek-r1-671b', name: 'DeepSeek-R1 671B' },
      { label: 'Llama系列' },
      { value: 'llama-7b', name: 'Llama 2/3 7B' },
      { value: 'llama-13b', name: 'Llama 2 13B' },
      { value: 'llama-70b', name: 'Llama 2/3 70B' },
      { value: 'llama-405b', name: 'Llama 3.1 405B' },
      { label: 'GLM系列' },
      { value: 'chatglm-6b', name: 'ChatGLM 6B' },
      { value: 'chatglm2-6b', name: 'ChatGLM2 6B' },
      { value: 'chatglm3-6b', name: 'ChatGLM3 6B' },
      { value: 'glm4-9b', name: 'GLM-4 9B' },
      { label: 'Baichuan系列' },
      { value: 'baichuan-7b', name: 'Baichuan 7B' },
      { value: 'baichuan-13b', name: 'Baichuan 13B' },
      { value: 'baichuan2-7b', name: 'Baichuan2 7B' },
      { value: 'baichuan2-13b', name: 'Baichuan2 13B' },
      { label: 'Yi系列' },
      { value: 'yi-6b', name: 'Yi 6B' },
      { value: 'yi-34b', name: 'Yi 34B' },
      { label: 'Mistral系列' },
      { value: 'mistral-7b', name: 'Mistral 7B' },
      { value: 'mixtral-8x7b', name: 'Mixtral 8x7B (47B)' },
      { value: 'mixtral-8x22b', name: 'Mixtral 8x22B (141B)' },
      { label: '其他模型' },
      { value: 'internlm-7b', name: 'InternLM 7B' },
      { value: 'internlm-20b', name: 'InternLM 20B' },
      { value: 'aquila-7b', name: 'Aquila 7B' },
      { value: 'bloom-176b', name: 'BLOOM 176B' },
      { value: 'opt-175b', name: 'OPT 175B' },
      { value: 'gpt3-175b', name: 'GPT-3 175B' }
    ],
    
    // 用于picker显示的模型类型选项（过滤掉label项）
    modelTypesForPicker: [
      { value: 'custom', name: '自定义模型' },
      { value: 'qwen-0.5b', name: 'Qwen 0.5B' },
      { value: 'qwen-1.5b', name: 'Qwen 1.5B' },
      { value: 'qwen-3b', name: 'Qwen 3B' },
      { value: 'qwen-7b', name: 'Qwen 7B' },
      { value: 'qwen-14b', name: 'Qwen 14B' },
      { value: 'qwen-32b', name: 'Qwen 32B' },
      { value: 'qwen-72b', name: 'Qwen 72B' },
      { value: 'qwen-110b', name: 'Qwen 110B' },
      { value: 'deepseek-1.3b', name: 'DeepSeek 1.3B' },
      { value: 'deepseek-7b', name: 'DeepSeek 7B' },
      { value: 'deepseek-16b', name: 'DeepSeek 16B' },
      { value: 'deepseek-67b', name: 'DeepSeek 67B' },
      { value: 'deepseek-236b', name: 'DeepSeek-V2 236B' },
      { value: 'deepseek-r1-671b', name: 'DeepSeek-R1 671B' },
      { value: 'llama-7b', name: 'Llama 2/3 7B' },
      { value: 'llama-13b', name: 'Llama 2 13B' },
      { value: 'llama-70b', name: 'Llama 2/3 70B' },
      { value: 'llama-405b', name: 'Llama 3.1 405B' },
      { value: 'chatglm-6b', name: 'ChatGLM 6B' },
      { value: 'chatglm2-6b', name: 'ChatGLM2 6B' },
      { value: 'chatglm3-6b', name: 'ChatGLM3 6B' },
      { value: 'glm4-9b', name: 'GLM-4 9B' },
      { value: 'baichuan-7b', name: 'Baichuan 7B' },
      { value: 'baichuan-13b', name: 'Baichuan 13B' },
      { value: 'baichuan2-7b', name: 'Baichuan2 7B' },
      { value: 'baichuan2-13b', name: 'Baichuan2 13B' },
      { value: 'yi-6b', name: 'Yi 6B' },
      { value: 'yi-34b', name: 'Yi 34B' },
      { value: 'mistral-7b', name: 'Mistral 7B' },
      { value: 'mixtral-8x7b', name: 'Mixtral 8x7B (47B)' },
      { value: 'mixtral-8x22b', name: 'Mixtral 8x22B (141B)' },
      { value: 'internlm-7b', name: 'InternLM 7B' },
      { value: 'internlm-20b', name: 'InternLM 20B' },
      { value: 'aquila-7b', name: 'Aquila 7B' },
      { value: 'bloom-176b', name: 'BLOOM 176B' },
      { value: 'opt-175b', name: 'OPT 175B' },
      { value: 'gpt3-175b', name: 'GPT-3 175B' }
    ],
    
    // 精度选项
    precisionOptions: [
      { value: 'fp32', name: 'FP32 (32位浮点)' },
      { value: 'fp16', name: 'FP16 (16位浮点)' },
      { value: 'bf16', name: 'BF16 (Brain Float16)' },
      { value: 'int8', name: 'INT8 (8位整数)' },
      { value: 'int4', name: 'INT4 (4位整数)' },
      { value: 'fp8', name: 'FP8 (8位浮点)' }
    ],
    
    // 上下文长度选项
    contextLengthOptions: [
      { value: 2048, name: '2K tokens' },
      { value: 4096, name: '4K tokens' },
      { value: 8192, name: '8K tokens' },
      { value: 16384, name: '16K tokens' },
      { value: 32768, name: '32K tokens' },
      { value: 65536, name: '64K tokens' },
      { value: 131072, name: '128K tokens' },
      { value: 262144, name: '256K tokens' },
      { value: 524288, name: '512K tokens' },
      { value: 1048576, name: '1024K tokens' },
      { value: 2097152, name: '2048K tokens' }
    ],
    
    // 并发选项
    concurrentOptions: [
      { value: 1, name: '1 并发' },
      { value: 2, name: '2 并发' },
      { value: 4, name: '4 并发' },
      { value: 8, name: '8 并发' },
      { value: 16, name: '16 并发' },
      { value: 32, name: '32 并发' },
      { value: 64, name: '64 并发' }
    ],
    
    // KV Cache优化选项
    kvCacheOptOptions: [
      { value: 'standard', name: '标准KV Cache' },
      { value: 'mla', name: 'MLA优化 (Multi-head Latent)' },
      { value: 'gqa', name: 'GQA优化 (Grouped Query)' }
    ],
    
    // 延迟选项
    latencyOptions: [
      { value: 'low', name: '低延迟 (<100ms)' },
      { value: 'medium', name: '中等延迟 (100-300ms)' },
      { value: 'high', name: '高延迟 (>300ms)' }
    ],
    
    // 索引值
    modelTypeIndex: 0,
    precisionIndex: 5,  // 对应 'fp8'
    contextLengthIndex: 5,  // 对应 65536
    concurrentIndex: 0,  // 对应 1
    kvCacheOptIndex: 1,  // 对应 'mla'
    latencyIndex: 1   // 对应 'medium'
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 预设模型配置
    this.modelConfigs = {
      'qwen-0.5b': { params: 0.5, precision: 'fp16' },
      'qwen-1.5b': { params: 1.5, precision: 'fp16' },
      'qwen-3b': { params: 3, precision: 'fp16' },
      'qwen-7b': { params: 7, precision: 'fp16' },
      'qwen-14b': { params: 14, precision: 'fp16' },
      'qwen-32b': { params: 32, precision: 'fp16' },
      'qwen-72b': { params: 72, precision: 'fp16' },
      'qwen-110b': { params: 110, precision: 'fp16' },
      'deepseek-1.3b': { params: 1.3, precision: 'fp16', kvPerToken: 50 },
      'deepseek-7b': { params: 7, precision: 'fp16', kvPerToken: 55 },
      'deepseek-16b': { params: 16, precision: 'fp16', kvPerToken: 60 },
      'deepseek-67b': { params: 67, precision: 'fp8', kvPerToken: 65 },
      'deepseek-236b': { params: 236, precision: 'fp8', kvPerToken: 70 },
      'deepseek-r1-671b': { params: 671, precision: 'fp8', kvPerToken: 70 },
      'llama-7b': { params: 7, precision: 'fp16' },
      'llama-13b': { params: 13, precision: 'fp16' },
      'llama-70b': { params: 70, precision: 'fp16' },
      'llama-405b': { params: 405, precision: 'fp8' },
      'chatglm-6b': { params: 6, precision: 'fp16' },
      'chatglm2-6b': { params: 6, precision: 'fp16' },
      'chatglm3-6b': { params: 6, precision: 'fp16' },
      'glm4-9b': { params: 9, precision: 'fp16' },
      'baichuan-7b': { params: 7, precision: 'fp16' },
      'baichuan-13b': { params: 13, precision: 'fp16' },
      'baichuan2-7b': { params: 7, precision: 'fp16' },
      'baichuan2-13b': { params: 13, precision: 'fp16' },
      'yi-6b': { params: 6, precision: 'fp16' },
      'yi-34b': { params: 34, precision: 'fp16' },
      'mistral-7b': { params: 7, precision: 'fp16' },
      'mixtral-8x7b': { params: 47, precision: 'fp16' },
      'mixtral-8x22b': { params: 141, precision: 'fp16' },
      'internlm-7b': { params: 7, precision: 'fp16' },
      'internlm-20b': { params: 20, precision: 'fp16' },
      'aquila-7b': { params: 7, precision: 'fp16' },
      'bloom-176b': { params: 176, precision: 'fp16' },
      'opt-175b': { params: 175, precision: 'fp16' },
      'gpt3-175b': { params: 175, precision: 'fp16' }
    };

    // 精度对应的字节数
    this.precisionBytes = {
      'fp32': 4,
      'fp16': 2,
      'bf16': 2,
      'int8': 1,
      'int4': 0.5,
      'fp8': 1
    };

    // GPU配置 (包括NVIDIA、AMD、国产GPU)
    this.gpuConfigs = [
      // NVIDIA GPU
      { name: 'NVIDIA V100 32GB', memory: 32, bandwidth: 900, price: 2, availability: 5, stability: 5, vendor: 'NVIDIA' },
      { name: 'NVIDIA A100 40GB', memory: 40, bandwidth: 1555, price: 4, availability: 4, stability: 5, vendor: 'NVIDIA' },
      { name: 'NVIDIA A100 80GB', memory: 80, bandwidth: 1935, price: 5, availability: 4, stability: 5, vendor: 'NVIDIA' },
      { name: 'NVIDIA A100 96GB', memory: 96, bandwidth: 1935, price: 5, availability: 3, stability: 5, vendor: 'NVIDIA' },
      { name: 'NVIDIA H100 80GB', memory: 80, bandwidth: 3350, price: 6, availability: 3, stability: 5, vendor: 'NVIDIA' },
      { name: 'NVIDIA H100 94GB', memory: 94, bandwidth: 3350, price: 6, availability: 2, stability: 5, vendor: 'NVIDIA' },
      { name: 'NVIDIA A800 80GB', memory: 80, bandwidth: 1935, price: 5, availability: 4, stability: 5, vendor: 'NVIDIA' },
      { name: 'NVIDIA H800 80GB', memory: 80, bandwidth: 3350, price: 6, availability: 3, stability: 5, vendor: 'NVIDIA' },
      { name: 'NVIDIA L40S 48GB', memory: 48, bandwidth: 864, price: 3, availability: 4, stability: 5, vendor: 'NVIDIA' },
      
      // AMD GPU
      { name: 'AMD MI250X 128GB', memory: 128, bandwidth: 3277, price: 5, availability: 3, stability: 4, vendor: 'AMD' },
      { name: 'AMD MI300X 192GB', memory: 192, bandwidth: 5300, price: 6, availability: 2, stability: 4, vendor: 'AMD' },
      
      // 寒武纪 (Cambricon)
      { name: '寒武纪 MLU370-X8 32GB', memory: 32, bandwidth: 1024, price: 3, availability: 4, stability: 4, vendor: '寒武纪' },
      { name: '寒武纪 MLU370-S4 16GB', memory: 16, bandwidth: 512, price: 2, availability: 5, stability: 4, vendor: '寒武纪' },
      { name: '寒武纪 MLU590 64GB', memory: 64, bandwidth: 2048, price: 4, availability: 4, stability: 4, vendor: '寒武纪' },
      
      // 昆仑芯 (Kunlun)
      { name: '昆仑芯 R200 32GB', memory: 32, bandwidth: 768, price: 3, availability: 4, stability: 4, vendor: '昆仑芯' },
      { name: '昆仑芯 R300 64GB', memory: 64, bandwidth: 1536, price: 4, availability: 3, stability: 4, vendor: '昆仑芯' },
      
      // 海光 (Hygon)
      { name: '海光 DCU K100 32GB', memory: 32, bandwidth: 1024, price: 3, availability: 4, stability: 4, vendor: '海光' },
      { name: '海光 DCU Z100 64GB', memory: 64, bandwidth: 2048, price: 4, availability: 3, stability: 4, vendor: '海光' },
      
      // 华为昇腾 (Ascend)
      { name: '华为 Ascend 910B 64GB', memory: 64, bandwidth: 1200, price: 4, availability: 4, stability: 4, vendor: '华为' },
      { name: '华为 Ascend 910 32GB', memory: 32, bandwidth: 1200, price: 3, availability: 5, stability: 4, vendor: '华为' },
      
      // 燧原科技 (Enflame)
      { name: '燧原 云燧T20 32GB', memory: 32, bandwidth: 819, price: 3, availability: 3, stability: 3, vendor: '燧原' },
      { name: '燧原 云燧T21 48GB', memory: 48, bandwidth: 1024, price: 4, availability: 3, stability: 3, vendor: '燧原' }
    ];
  },

  /**
   * 监听模型类型变化
   */
  onModelTypeChange(e) {
    const index = parseInt(e.detail.value);
    if (index >= 0 && index < this.data.modelTypesForPicker.length) {
      const modelType = this.data.modelTypesForPicker[index].value;
      this.setData({
        modelType: modelType,
        modelTypeIndex: index
      });
      
      if (modelType !== 'custom' && this.modelConfigs[modelType]) {
        const config = this.modelConfigs[modelType];
        this.setData({
          modelParams: config.params,
          precision: config.precision
        });
        
        // 同步更新精度索引
        const precisionIndex = this.data.precisionOptions.findIndex(opt => opt.value === config.precision);
        if (precisionIndex !== -1) {
          this.setData({
            precisionIndex: precisionIndex
          });
        }
        
        if (config.kvPerToken) {
          this.setData({
            kvPerToken: config.kvPerToken
          });
        }
      }
    }
  },

  /**
   * 输入框值变化事件
   */
  onModelParamsChange(e) {
    this.setData({
      modelParams: parseFloat(e.detail.value) || 15
    });
  },

  onKvPerTokenChange(e) {
    this.setData({
      kvPerToken: parseFloat(e.detail.value) || 70
    });
  },

  /**
   * 选择器变化事件
   */
  onPrecisionChange(e) {
    const index = parseInt(e.detail.value);
    if (index >= 0 && index < this.data.precisionOptions.length) {
      const selectedValue = this.data.precisionOptions[index].value;
      this.setData({
        precision: selectedValue,
        precisionIndex: index
      });
    }
  },

  onContextLengthChange(e) {
    const index = parseInt(e.detail.value);
    if (index >= 0 && index < this.data.contextLengthOptions.length) {
      const selectedValue = this.data.contextLengthOptions[index].value;
      this.setData({
        contextLength: selectedValue,
        contextLengthIndex: index
      });
    }
  },

  onConcurrentChange(e) {
    const index = parseInt(e.detail.value);
    if (index >= 0 && index < this.data.concurrentOptions.length) {
      const selectedValue = this.data.concurrentOptions[index].value;
      this.setData({
        concurrent: selectedValue,
        concurrentIndex: index
      });
    }
  },

  onKvCacheOptChange(e) {
    const index = parseInt(e.detail.value);
    if (index >= 0 && index < this.data.kvCacheOptOptions.length) {
      const selectedValue = this.data.kvCacheOptOptions[index].value;
      this.setData({
        kvCacheOpt: selectedValue,
        kvCacheOptIndex: index
      });
    }
  },

  onLatencyChange(e) {
    const index = parseInt(e.detail.value);
    if (index >= 0 && index < this.data.latencyOptions.length) {
      const selectedValue = this.data.latencyOptions[index].value;
      this.setData({
        latency: selectedValue,
        latencyIndex: index
      });
    }
  },

  /**
   * 计算资源需求
   */
  calculate() {
    try {
      console.log('计算开始...');
      
      // 获取输入值
      const params = parseFloat(this.data.modelParams);
      const precision = this.data.precision;
      const contextLength = parseInt(this.data.contextLength);
      const concurrent = parseInt(this.data.concurrent);
      const kvPerToken = parseFloat(this.data.kvPerToken);
      const kvCacheOpt = this.data.kvCacheOpt;

      console.log('输入参数:', { params, precision, contextLength, concurrent, kvPerToken, kvCacheOpt });

      // 验证输入
      if (isNaN(params) || params <= 0) {
        wx.showToast({
          title: '请输入有效的参数量',
          icon: 'none'
        });
        return;
      }

      // 验证精度是否有效
      const bytesPerParam = this.precisionBytes[precision];
      if (typeof bytesPerParam === 'undefined') {
        wx.showToast({
          title: '请选择有效的推理精度',
          icon: 'none'
        });
        return;
      }
      
      // 计算模型参数总显存 (GB)
      const totalModelMemoryGB = (params * 1e9 * bytesPerParam) / Math.pow(1024, 3);

      // 计算KV Cache显存 (每卡都需要存储)
      let kvMemoryPerGPU = (concurrent * contextLength * kvPerToken) / (1024 * 1024);
      
      // 确保计算结果不是NaN
      if (isNaN(params) || !isFinite(params) || params <= 0) {
        wx.showToast({
          title: '参数量计算错误',
          icon: 'none'
        });
        return;
      }
      
      if (isNaN(totalModelMemoryGB) || !isFinite(totalModelMemoryGB)) {
        wx.showToast({
          title: '模型显存计算错误',
          icon: 'none'
        });
        return;
      }
      
      if (isNaN(kvMemoryPerGPU) || !isFinite(kvMemoryPerGPU)) {
        wx.showToast({
          title: 'KV Cache显存计算错误',
          icon: 'none'
        });
        return;
      }

      // KV Cache优化系数
      const kvOptFactor = {
        'standard': 1.0,
        'mla': 1.0,  // MLA已经体现在kvPerToken中
        'gqa': 0.7   // GQA可以减少约30%
      };
      kvMemoryPerGPU *= kvOptFactor[kvCacheOpt];

      console.log('计算结果:', { totalModelMemoryGB, kvMemoryPerGPU });

      // 生成多种GPU卡数方案
      this.generateGPUSolutions(totalModelMemoryGB, kvMemoryPerGPU, params, precision, contextLength, 
                                  concurrent, kvPerToken, kvCacheOpt);

      // 延迟显示结果，确保所有数据都已设置完成
      setTimeout(() => {
        this.setData({
          showResults: true
        });
        
        wx.pageScrollTo({
          selector: '#results',
          duration: 500
        });
      }, 100);
      
      console.log('计算完成');
    } catch (error) {
      console.error('计算错误:', error);
      wx.showToast({
        title: '计算时发生错误',
        icon: 'none'
      });
    }
  },

  generateGPUSolutions(totalModelMemoryGB, kvMemoryPerGPU, params, precision, contextLength, 
                      concurrent, kvPerToken, kvCacheOpt) {
    try {
      console.log('开始生成GPU方案...');
      const allSolutions = [];
      
      // 尝试不同的GPU卡数: 1, 2, 4, 8, 16
      const cardCounts = [1, 2, 4, 8, 16];
  
      cardCounts.forEach(numGPUs => {
        // 模型显存分摊到每卡
        const modelMemoryPerGPU = totalModelMemoryGB / numGPUs;
        
        // 单卡总需求(含框架开销10%)
        const totalMemoryPerGPU = (modelMemoryPerGPU + kvMemoryPerGPU) * 1.1;
        
        // 检查每种GPU配置
        this.gpuConfigs.forEach(gpu => {
          if (gpu.memory >= totalMemoryPerGPU) {
            const utilization = ((totalMemoryPerGPU / gpu.memory) * 100).toFixed(1);
            const totalMemory = gpu.memory * numGPUs;
            const totalBandwidth = gpu.bandwidth * numGPUs;
            const kvMemoryTotal = kvMemoryPerGPU * numGPUs;
            
            allSolutions.push({
              gpu: gpu,
              numGPUs: numGPUs,
              modelMemoryPerGPU: modelMemoryPerGPU,
              kvMemoryPerGPU: kvMemoryPerGPU,
              totalMemoryPerGPU: totalMemoryPerGPU,
              totalModelMemory: totalModelMemoryGB,
              totalKVMemory: kvMemoryTotal,
              utilization: parseFloat(utilization),
              totalMemory: totalMemory,
              totalBandwidth: totalBandwidth
            });
          }
        });
      });

      if (allSolutions.length === 0) {
        // 显示基本信息
        this.setData({
          modelMemory: totalModelMemoryGB.toFixed(2) + ' GB',
          kvMemory: kvMemoryPerGPU.toFixed(2) + ' GB/卡',
          totalMemory: '无可用方案',
          recommendMemory: '请调整配置',
          gpuOptions: [{
            warning: true,
            content: '⚠️ 无法找到合适的GPU配置。模型太大,建议:\n\n• 使用模型量化技术(INT8可减少50%,INT4可减少75%)\n• 减少并发数或上下文长度以降低KV Cache占用\n• 考虑使用更大显存的GPU或更多GPU卡数'
          }]
        });
        
        // 显示性能和公式(即使没有可用方案)
        this.calculatePerformance(params, concurrent, contextLength, 8, totalModelMemoryGB);
        this.showFormula(params, precision, contextLength, concurrent, kvPerToken, kvCacheOpt, 8, 
                         totalModelMemoryGB, totalModelMemoryGB/8, kvMemoryPerGPU*8, kvMemoryPerGPU, (totalModelMemoryGB/8 + kvMemoryPerGPU)*1.1);
        return;
      }

      // 按总卡数排序,优先显示卡数少的方案
      allSolutions.sort((a, b) => {
        if (a.numGPUs !== b.numGPUs) return a.numGPUs - b.numGPUs;
        return a.gpu.memory - b.gpu.memory;
      });

      if (allSolutions.length > 0) {
        // 计算最推荐方案(综合价格、稳定性、可获取性)
        const bestSolution = this.calculateBestSolution(allSolutions);
        
        // 显示最推荐方案
        this.displayBestSolution(bestSolution);

        // 显示第一个方案的详细信息
        const firstSolution = allSolutions[0];
        this.setData({
          modelMemory: `${firstSolution.modelMemoryPerGPU ? firstSolution.modelMemoryPerGPU.toFixed(2) : '0.00'} GB × ${firstSolution.numGPUs}卡 = ${firstSolution.totalModelMemory ? firstSolution.totalModelMemory.toFixed(2) : '0.00'} GB`,
          kvMemory: `${firstSolution.kvMemoryPerGPU ? firstSolution.kvMemoryPerGPU.toFixed(2) : '0.00'} GB × ${firstSolution.numGPUs}卡 = ${firstSolution.totalKVMemory ? firstSolution.totalKVMemory.toFixed(2) : '0.00'} GB`,
          totalMemory: `${firstSolution.totalMemoryPerGPU ? firstSolution.totalMemoryPerGPU.toFixed(2) : '0.00'} GB × ${firstSolution.numGPUs}卡 = ${(firstSolution.totalMemoryPerGPU && firstSolution.numGPUs ? (firstSolution.totalMemoryPerGPU * firstSolution.numGPUs).toFixed(2) : '0.00')} GB`,
          recommendMemory: `${firstSolution.gpu.memory} GB × ${firstSolution.numGPUs}卡 = ${firstSolution.totalMemory} GB (含10%开销)`
        });

        // 显示所有方案(限制显示前15个)
        const displaySolutions = allSolutions.slice(0, 15); // 增加到15个
        const gpuOptions = displaySolutions.map((solution, index) => {
          const badge = index === 0 ? '推荐' : 
                       solution.utilization > 85 ? '高利用率' : 
                       solution.numGPUs === 1 ? '单卡' : '';
          
          // 价格区间(单卡,单位:万元人民币)
          const priceRanges = {
            1: '1-3万',
            2: '3-6万', 
            3: '6-10万',
            4: '10-15万',
            5: '15-25万',
            6: '25-40万'
          };
          const priceRange = priceRanges[solution.gpu.price] || '未知';
          const totalPriceMin = solution.gpu.price * solution.numGPUs;
          const totalPriceMax = (solution.gpu.price + 1) * solution.numGPUs;
          
          return {
            name: solution.gpu.name,
            numGPUs: solution.numGPUs,
            badge: badge,
            vendor: solution.gpu.vendor,
            memory: solution.gpu.memory,
            totalMemory: solution.totalMemory,
            utilization: solution.utilization,
            bandwidth: solution.totalBandwidth,
            totalBandwidthTBps: (solution.totalBandwidth / 1000).toFixed(2),
            priceRange: priceRange
          };
        });

        this.setData({
          gpuOptions: gpuOptions
        });

        // 计算带宽和性能指标
        this.calculatePerformance(params, concurrent, contextLength, firstSolution.numGPUs, totalModelMemoryGB);

        // 显示计算公式
        this.showFormula(params, precision, contextLength, concurrent, kvPerToken, kvCacheOpt, firstSolution.numGPUs, 
                         firstSolution.totalModelMemory, firstSolution.modelMemoryPerGPU, 
                         firstSolution.totalKVMemory, firstSolution.kvMemoryPerGPU, firstSolution.totalMemoryPerGPU);

        // 显示警告信息
        this.showWarnings(concurrent, contextLength, firstSolution.totalMemoryPerGPU, firstSolution.numGPUs);
      } else {
        // 如果没有解决方案，则显示提示信息
        this.setData({
          modelMemory: '无可用方案',
          kvMemory: '无可用方案',
          totalMemory: '无可用方案',
          recommendMemory: '请调整配置',
          gpuOptions: [{
            warning: true,
            content: '⚠️ 无法找到合适的GPU配置。模型太大,建议:\n\n• 使用模型量化技术(INT8可减少50%,INT4可减少75%)\n• 减少并发数或上下文长度以降低KV Cache占用\n• 考虑使用更大显存的GPU或更多GPU卡数'
          }]
        });
        
        // 显示性能和公式(即使没有可用方案)
        this.calculatePerformance(params, concurrent, contextLength, 8, totalModelMemoryGB);
        this.showFormula(params, precision, contextLength, concurrent, kvPerToken, kvCacheOpt, 8, 
                         totalModelMemoryGB, totalModelMemoryGB/8, kvMemoryPerGPU*8, kvMemoryPerGPU, (totalModelMemoryGB/8 + kvMemoryPerGPU)*1.1);
      }
      
      console.log('GPU方案生成完成');
    } catch (error) {
      console.error('生成GPU方案时出错:', error);
      this.setData({
        gpuOptions: [{
          warning: true,
          content: '生成方案时出错: ' + error.message
        }]
      });
    }
  },

  calculateBestSolution(solutions) {
    // 为每个方案计算综合评分
    const scoredSolutions = solutions.map(solution => {
      const gpu = solution.gpu;
      
      // 价格评分 (1-6分,分数越低越好,转换为0-100分,分数越高越好)
      const priceScore = (7 - gpu.price) / 6 * 100;
      
      // 稳定性评分 (1-5分,转换为0-100分)
      const stabilityScore = gpu.stability / 5 * 100;
      
      // 可获取性评分 (1-5分,转换为0-100分)
      const availabilityScore = gpu.availability / 5 * 100;
      
      // 显存利用率评分 (60-95%最优)
      let utilizationScore;
      if (solution.utilization >= 60 && solution.utilization <= 95) {
        utilizationScore = 100;
      } else if (solution.utilization < 60) {
        utilizationScore = solution.utilization / 60 * 100;
      } else {
        utilizationScore = Math.max(0, 100 - (solution.utilization - 95) * 2);
      }
      
      // GPU卡数评分 (卡数越少越好)
      const cardScore = Math.max(0, 100 - (solution.numGPUs - 1) * 10);
      
      // 综合评分 (加权平均)
      const totalScore = 
          priceScore * 0.3 +           // 价格权重30%
          stabilityScore * 0.25 +      // 稳定性权重25%
          availabilityScore * 0.25 +   // 可获取性权重25%
          utilizationScore * 0.1 +     // 利用率权重10%
          cardScore * 0.1;             // 卡数权重10%
      
      return Object.assign({}, solution, {
        priceScore: priceScore,
        stabilityScore: stabilityScore,
        availabilityScore: availabilityScore,
        utilizationScore: utilizationScore,
        cardScore: cardScore,
        totalScore: totalScore
      });
    });
    
    // 按综合评分排序,返回最高分
    scoredSolutions.sort((a, b) => b.totalScore - a.totalScore);
    return scoredSolutions[0];
  },

  displayBestSolution(solution) {
    const priceLevel = ['超低', '低', '中低', '中等', '中高', '高', '极高'][solution.gpu.price - 1];
    const stabilityLevel = ['差', '一般', '良好', '优秀', '卓越'][solution.gpu.stability - 1];
    const availabilityLevel = ['很难', '较难', '一般', '较易', '容易'][solution.gpu.availability - 1];
    
    // 厂商徽章颜色
    const vendorColor = {
      'NVIDIA': '#76b900',
      'AMD': '#ed1c24',
      '寒武纪': '#00a0e9',
      '昆仑芯': '#ff6b00',
      '海光': '#0066cc',
      '华为': '#ff0000',
      '燧原': '#7c3aed'
    };
    
    const bestSolutionData = {
      name: solution.gpu.name,
      numGPUs: solution.numGPUs,
      vendor: solution.gpu.vendor,
      vendorColor: vendorColor[solution.gpu.vendor] || '#666',
      memory: solution.gpu.memory,
      totalMemory: solution.totalMemory,
      utilization: solution.utilization,
      bandwidth: solution.totalBandwidth,
      totalBandwidthTBps: (solution.totalBandwidth / 1000).toFixed(2),
      priceLevel: priceLevel,
      stabilityLevel: stabilityLevel,
      availabilityLevel: availabilityLevel,
      priceScore: solution.priceScore,
      stabilityScore: solution.stabilityScore,
      availabilityScore: solution.availabilityScore,
      totalScore: solution.totalScore,
      priceScoreStr: solution.priceScore.toFixed(0),
      stabilityScoreStr: solution.stabilityScore.toFixed(0),
      availabilityScoreStr: solution.availabilityScore.toFixed(0),
      totalScoreStr: solution.totalScore.toFixed(0)
    };
    
    this.setData({
      bestSolution: bestSolutionData
    });
  },

  calculatePerformance(params, concurrent, contextLength, numGPUs, totalModelMemoryGB) {
    // 验证输入参数
    if (isNaN(params) || !isFinite(params) || params <= 0) {
      params = 15; // 默认值
    }
    if (isNaN(concurrent) || !isFinite(concurrent) || concurrent <= 0) {
      concurrent = 1; // 默认值
    }
    if (isNaN(contextLength) || !isFinite(contextLength) || contextLength <= 0) {
      contextLength = 65536; // 默认值
    }
    if (isNaN(numGPUs) || !isFinite(numGPUs) || numGPUs <= 0) {
      numGPUs = 1; // 默认值
    }
    if (isNaN(totalModelMemoryGB) || !isFinite(totalModelMemoryGB) || totalModelMemoryGB <= 0) {
      totalModelMemoryGB = 0; // 默认值
    }
    
    // 估算token生成速度(基于GPU性能和模型大小)
    // 简化估算: 小模型更快,大模型更慢
    let tokenSpeed;
    if (params < 10) {
      tokenSpeed = 100; // 10B以下模型
    } else if (params < 70) {
      tokenSpeed = 50;  // 10-70B模型
    } else if (params < 200) {
      tokenSpeed = 30;  // 70-200B模型
    } else {
      tokenSpeed = 20;  // 200B以上模型
    }
    
    // Token生成速度
    this.setData({
      tokenSpeed: `${tokenSpeed} tokens/s (估算)`
    });
    
    // 总推理吞吐量
    const totalThroughput = concurrent * tokenSpeed;
    this.setData({
      throughput: totalThroughput + ' tokens/s'
    });

    // GPU间通信带宽需求计算
    let bandwidthDisplay;
    if (numGPUs <= 1) {
      bandwidthDisplay = 'N/A (单卡无需通信)';
    } else {
      // 多GPU环境下的带宽需求
      // 主要考虑All-Reduce通信和激活值传输
      
      // 估算每次迭代需要传输的数据量
      // 模型并行: 需要在前向和反向传播时同步激活值
      // 简化计算: 每秒传输的数据量 ≈ 模型大小 × 传输频率系数
      
      const modelSizeGB = totalModelMemoryGB;
      
      // 传输频率系数(取决于模型架构和并行策略)
      // Tensor并行通常需要更频繁的通信
      const commFrequency = 0.1; // 简化假设: 每秒传输10%的模型数据
      
      // 每秒需要传输的数据量(GB/s)
      const dataPerSecondGB = modelSizeGB * commFrequency;
      
      // All-Reduce通信模式: 数据需要在所有GPU间同步
      // 环形All-Reduce的带宽需求 ≈ 2 × (N-1)/N × 数据量
      const allReduceFactor = 2 * (numGPUs - 1) / numGPUs;
      
      // 推荐带宽(GB/s) - 考虑效率,通常需要2-3倍的理论带宽
      const recommendBandwidthGBps = isNaN(dataPerSecondGB) || isNaN(allReduceFactor) ? 0 : dataPerSecondGB * allReduceFactor * 2.5;
      
      let interconnect;
      
      if (recommendBandwidthGBps >= 1000) {
        bandwidthDisplay = (recommendBandwidthGBps / 1000).toFixed(2) + ' TB/s';
        interconnect = ' (推荐NVSwitch)';
      } else if (recommendBandwidthGBps >= 600) {
        bandwidthDisplay = recommendBandwidthGBps.toFixed(0) + ' GB/s';
        interconnect = ' (推荐NVLink/NVSwitch)';
      } else if (recommendBandwidthGBps >= 200) {
        bandwidthDisplay = recommendBandwidthGBps.toFixed(0) + ' GB/s';
        interconnect = ' (推荐InfiniBand HDR)';
      } else if (recommendBandwidthGBps >= 100) {
        bandwidthDisplay = recommendBandwidthGBps.toFixed(0) + ' GB/s';
        interconnect = ' (推荐InfiniBand或NVLink)';
      } else {
        bandwidthDisplay = recommendBandwidthGBps.toFixed(0) + ' GB/s';
        interconnect = ' (PCIe 4.0可满足)';
      }
      
      bandwidthDisplay += interconnect;
    }
    
    this.setData({
      bandwidth: bandwidthDisplay
    });
  },

  showFormula(params, precision, contextLength, concurrent, kvPerToken, kvCacheOpt, numGPUs,
              totalModelMemoryGB, modelMemoryPerGPU, kvMemoryTotal, kvMemoryPerGPU, totalMemoryPerGPU) {
    const bytesPerParam = this.precisionBytes[precision];
    const kvOptName = {
      'standard': '标准KV Cache',
      'mla': 'MLA优化',
      'gqa': 'GQA优化'
    }[kvCacheOpt];

    let formula = `1. 模型参数显存计算:\n`;
    formula += `模型总显存 = 参数量 × 每参数字节数 ÷ (1024³)\n`;
    formula += `= ${params}B × ${bytesPerParam} bytes ÷ (1024³)\n`;
    formula += `= ${totalModelMemoryGB.toFixed(2)} GB\n`;
    formula += `模型权重在${numGPUs}卡间分片存储\n`;
    formula += `单卡模型显存 = ${totalModelMemoryGB.toFixed(2)} GB ÷ ${numGPUs}\n`;
    formula += `= ${modelMemoryPerGPU.toFixed(2)} GB/卡\n\n`;

    formula += `2. KV Cache显存计算 (${kvOptName}):\n`;
    formula += `⚠️ 关键: KV Cache在多卡环境下每卡都需要存储!\n`;
    formula += `单卡KV Cache = 并发数 × 上下文长度 × 每token显存 ÷ (1024²)\n`;
    formula += `= ${concurrent} × ${contextLength} × ${kvPerToken}KB ÷ (1024²)\n`;
    formula += `= ${kvMemoryPerGPU.toFixed(2)} GB/卡\n`;
    formula += `所有${numGPUs}卡总计 = ${kvMemoryPerGPU.toFixed(2)} GB × ${numGPUs}\n`;
    formula += `= ${kvMemoryTotal.toFixed(2)} GB\n\n`;

    formula += `3. 单卡实际显存需求:\n`;
    formula += `单卡显存 = (模型显存/卡 + KV Cache/卡) × 1.1 (框架开销10%)\n`;
    formula += `= (${modelMemoryPerGPU.toFixed(2)} + ${kvMemoryPerGPU.toFixed(2)}) × 1.1\n`;
    formula += `= ${totalMemoryPerGPU.toFixed(2)} GB/卡\n`;
    formula += `${numGPUs}卡总需求 = ${totalMemoryPerGPU.toFixed(2)} × ${numGPUs} = ${(totalMemoryPerGPU * numGPUs).toFixed(2)} GB\n\n`;

    formula += `阿里云公式对照:\n`;
    formula += `单卡需求 = req × l × (kvPerToken × 1024) / 2³⁰ + modelMemory / numGPUs\n`;
    formula += `其中 req=${concurrent}(并发), l=${contextLength}(上下文), kvPerToken=${kvPerToken}KB\n`;
    formula += `= ${concurrent} × ${contextLength} × ${kvPerToken * 1024} / ${Math.pow(2, 30).toLocaleString()}\n`;
    formula += `  + ${totalModelMemoryGB.toFixed(2)} / ${numGPUs}\n`;
    formula += `= ${((concurrent * contextLength * kvPerToken * 1024) / Math.pow(2, 30)).toFixed(2)} + ${modelMemoryPerGPU.toFixed(2)}\n`;
    formula += `= ${(((concurrent * contextLength * kvPerToken * 1024) / Math.pow(2, 30)) + modelMemoryPerGPU).toFixed(2)} GB/卡 (不含框架开销)\n\n`;
    
    formula += `DeepSeek-R1官方案例验证:\n`;
    formula += `• 模型: 671B × FP8(1byte) = 625GB ÷ 8卡 = 78.13GB/卡\n`;
    formula += `• KV Cache: 1并发 × 64K tokens × 70KB = 4.375GB/卡\n`;
    formula += `• 8卡总KV Cache: 4.375GB × 8 = 35GB ✓\n`;
    formula += `• 单卡总计: 78.13 + 4.375 = 82.5GB/卡\n`;
    formula += `• 推荐配置: 8 × A100-96GB = 768GB ✅`;

    this.setData({
      formulaDetail: formula
    });
  },

  showWarnings(concurrent, contextLength, totalMemoryPerGPU, numGPUs) {
    const warnings = [];
    const totalMemory = totalMemoryPerGPU * numGPUs;

    if (totalMemoryPerGPU > 80) {
      warnings.push('⚠️ 单卡显存需求超过80GB,建议使用H100或A100-80GB等高端GPU');
    }

    if (totalMemory > 640) {
      warnings.push('⚠️ 总显存需求超过640GB,建议使用模型量化技术(INT8/INT4)降低显存占用');
    }

    if (concurrent < 4 && totalMemoryPerGPU < 50) {
      warnings.push('💡 当前配置单卡显存利用率较低,可以适当增加并发数提高GPU利用率');
    }

    if (contextLength > 32768 && concurrent > 8) {
      warnings.push('⚠️ 长上下文(>32K) + 高并发(>8)会导致KV Cache占用激增,建议适当降低并发或限制单次请求长度');
    }

    if (numGPUs > 1 && totalMemoryPerGPU < 30) {
      warnings.push('💡 在多卡环境下,可以考虑减少GPU数量,使用更大显存的单卡可能更经济');
    }

    let warningMessage = '';
    if (warnings.length > 0) {
      warningMessage = warnings.join('\n\n');
    } else {
      warningMessage = '✅ 配置合理,显存利用率良好';
    }

    this.setData({
      warningMsg: warningMessage
    });
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },

  /**
   * 确保所有选择器的值都在有效的范围内
   */
  ensureValidSelection() {
    // 验证并修正模型类型
    if (!this.isValidOption(this.data.modelTypesForPicker, this.data.modelType)) {
      this.setData({ modelType: 'custom' });
    }
    
    // 验证并修正精度
    if (!this.isValidOption(this.data.precisionOptions, this.data.precision)) {
      this.setData({ precision: 'fp8' });
    }
    
    // 验证并修正上下文长度
    if (!this.isValidOption(this.data.contextLengthOptions, this.data.contextLength)) {
      this.setData({ contextLength: 65536 });
    }
    
    // 验证并修正并发数
    if (!this.isValidOption(this.data.concurrentOptions, this.data.concurrent)) {
      this.setData({ concurrent: 1 });
    }
    
    // 验证并修正KV Cache优化
    if (!this.isValidOption(this.data.kvCacheOptOptions, this.data.kvCacheOpt)) {
      this.setData({ kvCacheOpt: 'mla' });
    }
    
    // 验证并修正延迟
    if (!this.isValidOption(this.data.latencyOptions, this.data.latency)) {
      this.setData({ latency: 'medium' });
    }
  },
  
  /**
   * 检查选项是否在数组中有效
   */
  isValidOption(optionArray, value) {
    return optionArray.some(option => option.value === value);
  },



  getRecommendationReason(solution) {
    const reasons = [];
    
    if (solution.priceScore >= 70) {
      reasons.push('性价比高');
    }
    if (solution.stabilityScore >= 80) {
      reasons.push('稳定性优秀');
    }
    if (solution.availabilityScore >= 80) {
      reasons.push('市场供应充足');
    }
    if (solution.utilization >= 60 && solution.utilization <= 90) {
      reasons.push('显存利用率合理');
    }
    if (solution.numGPUs <= 4) {
      reasons.push('卡数少,部署简单');
    }
    if (solution.vendor === 'NVIDIA') {
      reasons.push('生态成熟');
    } else if (['寒武纪', '昆仑芯', '海光', '华为', '燧原'].includes(solution.vendor)) {
      reasons.push('支持国产,自主可控');
    }
    
    return reasons.length > 0 ? reasons.join('、') : '综合性能均衡';
  }
})