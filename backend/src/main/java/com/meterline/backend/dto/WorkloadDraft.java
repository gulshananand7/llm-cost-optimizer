
package com.meterline.backend.dto;

import java.util.List;

public class WorkloadDraft {

    private String provider;
    private String model;
    private String requests;
    private String inputTokens;
    private String outputTokens;
    private String taskType;
    private String quality;
    private String repeatedPrefix;
    private String batchShare;

    private List<String> inferredFields;

    public String getProvider() {
        return provider;
    }

    public void setProvider(String provider) {
        this.provider = provider;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public String getRequests() {
        return requests;
    }

    public void setRequests(String requests) {
        this.requests = requests;
    }

    public String getInputTokens() {
        return inputTokens;
    }

    public void setInputTokens(String inputTokens) {
        this.inputTokens = inputTokens;
    }

    public String getOutputTokens() {
        return outputTokens;
    }

    public void setOutputTokens(String outputTokens) {
        this.outputTokens = outputTokens;
    }

    public String getTaskType() {
        return taskType;
    }

    public void setTaskType(String taskType) {
        this.taskType = taskType;
    }

    public String getQuality() {
        return quality;
    }

    public void setQuality(String quality) {
        this.quality = quality;
    }

    public String getRepeatedPrefix() {
        return repeatedPrefix;
    }

    public void setRepeatedPrefix(String repeatedPrefix) {
        this.repeatedPrefix = repeatedPrefix;
    }

    public String getBatchShare() {
        return batchShare;
    }

    public void setBatchShare(String batchShare) {
        this.batchShare = batchShare;
    }

    public List<String> getInferredFields() {
        return inferredFields;
    }

    public void setInferredFields(List<String> inferredFields) {
        this.inferredFields = inferredFields;
    }
}
